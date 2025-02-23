import React from 'react';
import { Editor } from '@tiptap/react';
import classNames from 'classnames';
import TooltipWrapper from 'components/Tooltip/Tooltip';
import {
  RiBold,
  RiItalic,
  RiStrikethrough,
  RiLink,
  RiListUnordered,
  RiListOrdered2,
} from '@remixicon/react';
import {
  getSelection,
  findAndUpdateExistingLink,
  updateSelectedText,
  insertNewLink,
  LinkData,
} from './EditorHelpers';

import styles from './EditorToolbar.module.scss';

type EditorToolbarProps = {
  editor: Editor | null;
  onEditLink: (data: LinkData) => Promise<LinkData | undefined>;
};

const EditorToolbar = ({ editor, onEditLink }: EditorToolbarProps) => {
  if (!editor) return null;

  const isLinkActive = editor.isActive('link');
  const linkAttributes = editor.getAttributes('link');

  const handleLinkOperation = async () => {
    const selection = getSelection(editor);
    let dialogText = selection.text;

    if (isLinkActive && !selection.hasSelection) {
      const { state } = editor;
      const { from, to } = state.selection;
      editor.commands.extendMarkRange('link');
      const linkSelection = editor.state.selection;
      dialogText = state.doc.textBetween(linkSelection.from, linkSelection.to);

      editor.commands.setTextSelection({ from, to });
    }

    const dialogConfig = {
      text: dialogText,
      url: isLinkActive ? linkAttributes.href : '',
      title: isLinkActive ? 'Edit Link' : 'Add Link',
    };

    const result = await onEditLink(dialogConfig);

    if (result && result.url) {
      if (selection.hasSelection) {
        updateSelectedText(editor, result, selection);
      } else if (isLinkActive) {
        findAndUpdateExistingLink(editor, result);
      } else {
        insertNewLink(editor, result);
      }
    }
  };

  return (
    <div className={styles.toolbar}>
      <TooltipWrapper overlay="Bold">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={classNames(styles.toolbarButton, {
            [styles.isActive]: editor.isActive('bold'),
          })}
        >
          <RiBold />
        </button>
      </TooltipWrapper>

      <TooltipWrapper overlay="Italic">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={classNames(styles.toolbarButton, {
            [styles.isActive]: editor.isActive('italic'),
          })}
        >
          <RiItalic />
        </button>
      </TooltipWrapper>

      <TooltipWrapper overlay="Strikethrough">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={classNames(styles.toolbarButton, {
            [styles.isActive]: editor.isActive('strike'),
          })}
        >
          <RiStrikethrough />
        </button>
      </TooltipWrapper>

      <div className={styles.toolbarDivider} />

      <TooltipWrapper overlay="Bullet List">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={classNames(styles.toolbarButton, {
            [styles.isActive]: editor.isActive('bulletList'),
          })}
        >
          <RiListUnordered />
        </button>
      </TooltipWrapper>

      <TooltipWrapper overlay="Numbered List">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={classNames(styles.toolbarButton, {
            [styles.isActive]: editor.isActive('orderedList'),
          })}
        >
          <RiListOrdered2 />
        </button>
      </TooltipWrapper>

      <div className={styles.toolbarDivider} />

      <TooltipWrapper overlay={isLinkActive ? 'Edit Link' : 'Add Link'}>
        <button
          type="button"
          onClick={handleLinkOperation}
          className={classNames(styles.toolbarButton, {
            [styles.isActive]: isLinkActive,
          })}
        >
          <RiLink />
        </button>
      </TooltipWrapper>
    </div>
  );
};

export default EditorToolbar;
