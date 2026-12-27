import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { signOutUser, deleteAccount, authErrorMessage } from '../../firebase/auth';
import { deleteCloudData } from '../../lib/sync';
import { store } from '../../lib/store';
import { Dialog, Field, Icon, Row, RowGroup, SectionLabel } from '../ui';

type Pending = 'device' | 'everything' | 'account' | null;

/** Reset options: clear this device only, or delete everything everywhere. */
const DataSection: React.FC = () => {
  const { user } = useAuth();
  const [pending, setPending] = useState<Pending>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [password, setPassword] = useState('');
  const [accountError, setAccountError] = useState('');

  const closeDialog = () => { setPending(null); setPassword(''); setAccountError(''); };

  const removeAccount = async () => {
    if (!password) { setAccountError('Enter your password to confirm.'); return; }
    setBusy(true);
    setAccountError('');
    try {
      await deleteAccount(password);
      store.resetLocal();
      closeDialog();
      setMessage('Your account and all of its data were permanently deleted.');
    } catch (err) {
      setAccountError(authErrorMessage(err));
    }
    setBusy(false);
  };

  const clearDevice = async () => {
    setBusy(true);
    // Sign out first, otherwise cloud sync would immediately restore the data
    if (user) await signOutUser().catch(() => {});
    store.resetLocal();
    setBusy(false);
    setPending(null);
    setMessage(user ? 'This device was cleared and signed out. Your cloud data is untouched.' : 'This device was reset.');
  };

  const deleteEverything = async () => {
    if (!user) return;
    setBusy(true);
    try {
      await deleteCloudData(user.uid);
      store.resetLocal();
      setMessage('All your meditation data was deleted. Your account still exists.');
    } catch {
      setMessage('Could not reach the cloud. Nothing was deleted — try again when online.');
    }
    setBusy(false);
    setPending(null);
  };

  return (
    <section>
      <SectionLabel>Your data</SectionLabel>
      <RowGroup>
        <Row
          icon="refresh"
          title={user ? 'Clear this device' : 'Reset app'}
          subtitle={user
            ? 'Removes data from this device and signs out. Your synced data stays in your account.'
            : 'Deletes presets, history and settings on this device.'}
          onClick={() => setPending('device')}
          right={<Icon name="chevronRight" size={16} className="text-faint" />}
        />
        {user && (
          <Row
            icon="trash"
            title="Delete all my data"
            subtitle="Permanently deletes your presets, history and settings from every device."
            onClick={() => setPending('everything')}
            right={<Icon name="chevronRight" size={16} className="text-faint" />}
          />
        )}
        {user && (
          <Row
            icon="x"
            title="Delete account"
            subtitle="Permanently deletes your account and everything in it."
            onClick={() => setPending('account')}
            right={<Icon name="chevronRight" size={16} className="text-faint" />}
          />
        )}
      </RowGroup>
      {message && <p className="mt-2 px-1 text-xs text-muted" role="status">{message}</p>}

      <Dialog
        open={pending === 'device'}
        title={user ? 'Clear this device?' : 'Reset the app?'}
        body={user
          ? 'Everything on this device is removed and you are signed out. Sign in again any time to bring your synced data back.'
          : 'Your presets, history and settings on this device will be deleted. This can’t be undone.'}
        confirmLabel={busy ? 'Working…' : user ? 'Clear device' : 'Reset'}
        destructive
        onConfirm={clearDevice}
        onCancel={() => setPending(null)}
      />
      <Dialog
        open={pending === 'everything'}
        title="Delete all your data?"
        body="Your presets, meditation history and settings are permanently deleted from the cloud and this device. Other devices will no longer receive them. This can’t be undone."
        confirmLabel={busy ? 'Deleting…' : 'Delete everything'}
        destructive
        onConfirm={deleteEverything}
        onCancel={() => setPending(null)}
      />
      <Dialog
        open={pending === 'account'}
        title="Delete your account?"
        body={
          <div className="flex flex-col gap-4">
            <p>Your account ({user?.email}), presets, history and settings are permanently deleted from the cloud and this device. This can’t be undone.</p>
            <Field id="delete-account-password" label="Confirm with your password" icon="lock" type="password"
              value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" />
            {accountError && <p className="text-xs text-danger" role="alert">{accountError}</p>}
          </div>
        }
        confirmLabel={busy ? 'Deleting…' : 'Delete account'}
        destructive
        onConfirm={removeAccount}
        onCancel={closeDialog}
      />
    </section>
  );
};

export default DataSection;
