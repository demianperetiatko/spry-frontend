import { Button } from '../../components/forms';
import { useNavigate } from 'react-router-dom';
import React, { useState } from 'react';
import Input from '../../components/forms/Input/Input';
import { ReactComponent as Logo } from 'assets/images/logo_image.svg';
import styles from './InviteMembers.module.scss';
import classNames from 'classnames';
import { useInviteMembers } from './useInviteMembers';
import validateEmail from 'globals/utils/validateEmail';
import EmailPill from './EmailPill';
import { toast } from 'react-toastify';

const InviteMembers = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useInviteMembers();
  const [emailsInput, setEmailsInput] = useState<string>('');
  const [parsedEmails, setParsedEmails] = useState<string[]>([]);

  const parseEmails = () => {
    const newEmails = emailsInput
      .split(/[,\s]+/) // split by comma or space
      .map((e) => e.trim()) // remove leading and trailing spaces;
      .filter(Boolean); // remove empty strings

    const uniqueEmails = new Set([...parsedEmails, ...newEmails]); // remove duplicates;

    setParsedEmails(Array.from(uniqueEmails));
    setEmailsInput('');
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      parseEmails();
    }
  };

  const isEmailsValid =
    parsedEmails.every((e) => validateEmail(e)) && parsedEmails.length > 0;

  const removeEmail = (email: string) => () => {
    setParsedEmails((prev) => prev.filter((e) => e !== email));
  };

  const handleSendInvitationsClick = () => {
    mutateAsync({ emails: parsedEmails })
      .then(() => {
        toast.success('Invitations sent successfully');
        navigate('/team-view');
      })
      .catch((e) => {
        console.log(e);
        toast.error('Failed to send invitations');
      });
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <Button
          className={styles.signOutButton}
          onClick={() => navigate('/signup')}
          type="tertiary"
        >
          Sign out
        </Button>
        <div className={styles.logo}>
          <Logo />
        </div>
      </div>
      <div className={styles.mainContainer}>
        <h2>Invite members</h2>
        <p className={classNames(styles.text, 't-body2')}>
          [Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut eni...]
        </p>
        <div className={styles.emailsContainer}>
          <div className={styles.inputWrapper}>
            <Input
              value={emailsInput}
              onChange={(value) => setEmailsInput(value)}
              size="medium"
              onKeyDown={handleKeyDown}
              placeholder="Enter emails"
            />
            <Button
              type="primary"
              size="medium"
              disabled={!emailsInput}
              onClick={parseEmails}
            >
              Add
            </Button>
          </div>
          {parsedEmails.length === 0 ? (
            <p
              className={classNames(styles.text, styles.helperText, 't-body2')}
            >
              [Additional hint. describe the way how to add users by bulk or
              emails with comma]
            </p>
          ) : (
            <div className={styles.emailsList}>
              {parsedEmails.map((email, index) => (
                <EmailPill
                  key={index}
                  email={email}
                  isValid={validateEmail(email)}
                  removeEmail={removeEmail(email)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      <div className={styles.footer}>
        <div className={styles.footerContainer}>
          <Button
            type="tertiary"
            size="large"
            onClick={() => navigate('/team-view')}
          >
            Skip this step
          </Button>
          <Button
            type="primary"
            disabled={!isEmailsValid}
            size="large"
            onClick={() => handleSendInvitationsClick()}
          >
            {/* TODO: Implement isLoading for a Button */}
            <span className="t-subheader1">
              {isPending ? 'Sending...' : 'Send invitations'}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InviteMembers;
