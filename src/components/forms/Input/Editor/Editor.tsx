import React, { useEffect } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import { cn } from 'globals/utils/cn';
import EditorToolbar from './EditorToolbar';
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
  minHeight = 138,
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
          class:
            'text-blue-70 no-underline cursor-default hover:text-blue-60 hover:underline',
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
        className={cn(
          'group border border-neutral-40 rounded-[6px] transition-colors',
          isError ? 'border-red-60' : 'focus-within:border-neutral-80',
        )}
        style={
          {
            '--editor-max-height': `${maxHeight}px`,
            '--editor-min-height': `${minHeight}px`,
          } as React.CSSProperties
        }
      >
        <EditorContent
          editor={editor}
          className={cn(
            'p-2 h-full overflow-y-auto outline-none',
            'min-h-(--editor-min-height) max-h-[calc(var(--editor-max-height)-40px)]',
            '[&_.ProseMirror]:outline-none [&_.ProseMirror]:flex [&_.ProseMirror]:flex-col [&_.ProseMirror]:h-full [&_.ProseMirror]:min-h-inherit [&_.ProseMirror]:overflow-auto',
            '[&_.ProseMirror]:max-h-[calc(var(--editor-max-height)-16px)]',
            'group-focus-within:[&_.ProseMirror]:max-h-[calc(var(--editor-max-height)-40px-16px)]',
            '[&_.ProseMirror_p]:t-body2 [&_.ProseMirror_ul]:t-body2 [&_.ProseMirror_ol]:t-body2 [&_.ProseMirror_li]:t-body2',
            '[&_.ProseMirror_ul]:list-disc [&_.ProseMirror_ol]:list-decimal',
            '[&_.ProseMirror_ul]:pl-4.5 [&_.ProseMirror_ol]:pl-4.5',
            '[&_.ProseMirror_>p:last-child]:flex-1',
            '[&_.ProseMirror[data-placeholder]:not(:focus):before]:content-[attr(data-placeholder)] [&_.ProseMirror[data-placeholder]:not(:focus):before]:absolute [&_.ProseMirror[data-placeholder]:not(:focus):before]:text-neutral-50 [&_.ProseMirror[data-placeholder]:not(:focus):before]:pointer-events-none',
          )}
        />
        <div
          className="border-t border-neutral-40 invisible group-focus-within:visible"
          tabIndex={0}
          role="toolbar"
        >
          <EditorToolbar editor={editor} onEditLink={handleEditLink} />
        </div>
      </div>
      {editLinkDialog}
      {previewLinkDialog}
    </>
  );
};

export default Editor;
