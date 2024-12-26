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

type ParsedEmail = {
  email: string;
  isValid: boolean;
};

const InviteMembers = () => {
  const navigate = useNavigate();
  const { mutateAsync, isPending, error } = useInviteMembers();
  const [emailsInput, setEmailsInput] = useState<string>('');
  const [parsedEmails, setParsedEmails] = useState<ParsedEmail[]>([]);

  const parseEmails = () => {
    toast.success('Invitations sent');
    // toast.info('Invitations sent');
    // toast.error('Invitations sent');
    const emails = new Set(emailsInput.split(',').map((e) => e.trim())); // trim & remove duplicates;
    const parsedEmails = [];

    for (let email of emails) {
      parsedEmails.push({
        email,
        isValid: validateEmail(email),
      });
    }
    setParsedEmails(parsedEmails);
    setEmailsInput('');
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      parseEmails();
    }
  };

  const isEmailsValid =
    parsedEmails.every((e) => e.isValid) && parsedEmails.length > 0;

  const removeEmail = (email: string) => () => {
    setParsedEmails((prev) => prev.filter((e) => e.email !== email));
  };

  const handleSendInvitationsClick = () => {
    // mutateAsync({ emails: 'test' }).then(() => {
    //   console.log('Invitations sent');
    // });
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.header}>
        <Button
          className={styles.signOutButton}
          text="Sign out"
          onClick={() => navigate('/signup')}
          type="tertiary"
        />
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
              size="small"
              onKeyDown={handleKeyDown}
              placeholder="Enter emails"
            />
            <Button
              text="Add"
              type="primary"
              size="medium"
              disabled={!emailsInput}
              onClick={parseEmails}
            />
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
                  email={email.email}
                  isValid={email.isValid}
                  removeEmail={removeEmail(email.email)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      <div className={styles.footer}>
        <div className={styles.footerContainer}>
          <Button text="Skip this step" type="tertiary" size="large" />
          <Button
            text="Send invitations"
            type="primary"
            disabled={!isEmailsValid}
            size="large"
            onClick={() => handleSendInvitationsClick()}
          />
        </div>
      </div>
    </div>
  );
};

export default InviteMembers;
