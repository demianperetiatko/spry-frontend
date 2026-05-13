import React from 'react';
import { Editor } from '@tiptap/react';
import { cn } from 'globals/utils/cn';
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
  updateSelectedText,
  insertNewLink,
  LinkData,
  findAndUpdateExistingLink,
} from './EditorHelpers';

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

  const buttonClasses = (isActive: boolean) =>
    cn(
      'rounded-[6px] border-none bg-transparent p-[6px] flex items-center justify-center cursor-pointer transition-colors',
      'hover:bg-neutral-25 [&>svg]:w-4 [&>svg]:h-4 [&>svg]:text-neutral-60',
      isActive && 'bg-neutral-25 [&>svg]:text-neutral-80',
    );

  return (
    <div className="flex gap-1.5 p-1.5">
      <TooltipWrapper overlay="Bold">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={buttonClasses(editor.isActive('bold'))}
        >
          <RiBold />
        </button>
      </TooltipWrapper>

      <TooltipWrapper overlay="Italic">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={buttonClasses(editor.isActive('italic'))}
        >
          <RiItalic />
        </button>
      </TooltipWrapper>

      <TooltipWrapper overlay="Strikethrough">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={buttonClasses(editor.isActive('strike'))}
        >
          <RiStrikethrough />
        </button>
      </TooltipWrapper>

      <div className="w-px h-5 bg-neutral-30 my-1 mx-1.5" />

      <TooltipWrapper overlay="Bullet List">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={buttonClasses(editor.isActive('bulletList'))}
        >
          <RiListUnordered />
        </button>
      </TooltipWrapper>

      <TooltipWrapper overlay="Numbered List">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={buttonClasses(editor.isActive('orderedList'))}
        >
          <RiListOrdered2 />
        </button>
      </TooltipWrapper>

      <div className="w-px h-5 bg-neutral-30 my-1 mx-1.5" />

      <TooltipWrapper overlay={isLinkActive ? 'Edit Link' : 'Add Link'}>
        <button
          type="button"
          onClick={handleLinkOperation}
          className={buttonClasses(isLinkActive)}
        >
          <RiLink />
        </button>
      </TooltipWrapper>
    </div>
  );
};

export default EditorToolbar;
