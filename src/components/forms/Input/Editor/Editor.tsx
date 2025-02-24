import React, { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import classNames from 'classnames';
import EditorToolbar from './EditorToolbar';
import styles from './Editor.module.scss';
import { useEditLinkDialog } from './dialogs/EditLinkDialog/EditLinkDialog';
import { usePreviewLinkDialog } from './dialogs/PreviewLinkDialog';
import {
  handleProseMirrorClick,
  handleProseMirrorKeyDown,
  findAndUpdateExistingLink,
  findAndDeleteLink,
  getSelection,
  LinkData,
} from './EditorHelpers';

type EditorProps = {
  value: string;
  onChange?: (content: string) => void;
  placeholder?: string;
  isError?: boolean;
  maxHeight?: number;
  minHeight?: number;
};

const Editor = ({
  value,
  onChange,
  placeholder = '',
  isError,
  maxHeight = 370,
  minHeight = 178,
}: EditorProps): JSX.Element => {
  const { modal: editLinkDialog, invoke: openEditLinkDialog } =
    useEditLinkDialog();
  const { modal: previewLinkDialog, invoke: openPreviewLinkDialog } =
    usePreviewLinkDialog();

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: styles.editorLink,
        },
      }),
    ],
    content: value,
    onUpdate: ({ editor }) => {
      onChange?.(editor.getHTML());

      const editorElement = editor.view.dom;
      const isEmpty = editor.isEmpty;

      if (isEmpty) {
        editorElement.setAttribute('data-placeholder', placeholder);
      } else {
        editorElement.removeAttribute('data-placeholder');
      }
    },
    editorProps: {
      attributes: {
        'data-placeholder': value ? '' : placeholder,
      },
      handleClick: (view, pos, event) => {
        const hasLink = handleProseMirrorClick(view, pos, event);
        if (editor && hasLink) {
          const selection = getSelection(editor);
          handlePreviewLink({
            text: selection.text,
            url: editor?.getAttributes('link').href,
          });
        }
      },
      handleKeyDown: handleProseMirrorKeyDown,
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value);
    }
  }, [value, editor]);

  const handleEditLink = async (data: LinkData) => {
    const result = await openEditLinkDialog(data);
    return result;
  };

  const handlePreviewLink = async (data: LinkData) => {
    const result = await openPreviewLinkDialog(data);

    if (result && editor) {
      if (result.action === 'edit') {
        editor.chain().focus().extendMarkRange('link');

        const editResult = await handleEditLink({
          text: data.text,
          url: data.url,
          title: 'Edit Link',
        });

        if (editResult) {
          findAndUpdateExistingLink(editor, editResult);
        }
      } else if (result.action === 'remove') {
        findAndDeleteLink(editor);
      }
    }
  };

  return (
    <>
      <div
        className={classNames(styles.editorContainer, {
          [styles.error]: isError,
        })}
        style={
          {
            '--editor-max-height': `${maxHeight}px`,
            '--editor-min-height': `${minHeight}px`,
          } as React.CSSProperties
        }
      >
        <EditorContent editor={editor} className={styles.editorContent} />
        <div className={styles.editorToolbar} tabIndex={0} role="toolbar">
          <EditorToolbar editor={editor} onEditLink={handleEditLink} />
        </div>
      </div>
      {editLinkDialog}
      {previewLinkDialog}
    </>
  );
};

export default Editor;
