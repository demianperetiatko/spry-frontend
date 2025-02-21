import { Editor } from '@tiptap/react';
import { EditorView } from 'prosemirror-view';
import { Node, Mark } from 'prosemirror-model';

export type LinkData = {
  text: string;
  url: string;
  title?: string;
};

export type SelectionData = {
  text: string;
  from: number;
  to: number;
  hasSelection: boolean;
};

export const getSelection = (editor: Editor): SelectionData => {
  const { from, to } = editor.state.selection;
  const text = editor.state.doc.textBetween(from, to);
  return {
    text: text || '',
    from,
    to,
    hasSelection: from !== to,
  };
};

export const handleProseMirrorClick = (
  view: EditorView,
  pos: number,
  event: MouseEvent,
): boolean => {
  const node = view.state.doc.nodeAt(pos) as Node | null;
  const attrs = node?.marks.find((mark: Mark) => mark.type.name === 'link')
    ?.attrs as { href: string } | undefined;

  if (attrs) {
    event.preventDefault();
    return true;
  }
  return false;
};

export const handleProseMirrorKeyDown = (
  view: EditorView,
  event: KeyboardEvent,
): boolean => {
  const { selection } = view.state;
  const { empty, $from } = selection;

  if (empty && $from.marks().some((mark: any) => mark.type.name === 'link')) {
    view.dispatch(view.state.tr.removeStoredMark(view.state.schema.marks.link));
  }
  return false;
};

export const findAndUpdateExistingLink = (
  editor: Editor,
  linkData: LinkData,
) => {
  const startPosition = editor.state.selection.from;
  editor
    .chain()
    .focus()
    .extendMarkRange('link')
    .command(({ tr, state }) => {
      const { from, to } = state.selection;
      tr.replaceWith(from, to, state.schema.text(linkData.text));
      return true;
    })
    .setLink({ href: linkData.url })
    .setTextSelection(startPosition + linkData.text.length)
    .run();
};

export const updateSelectedText = (
  editor: Editor,
  linkData: LinkData,
  selection: SelectionData,
) => {
  editor
    .chain()
    .focus()
    .setTextSelection({ from: selection.from, to: selection.to })
    .command(({ tr, state }) => {
      const { from, to } = state.selection;
      tr.replaceWith(from, to, state.schema.text(linkData.text));
      return true;
    })
    .setLink({ href: linkData.url })
    .run();
};

export const insertNewLink = (editor: Editor, linkData: LinkData) => {
  const startPosition = editor.state.selection.from;
  editor
    .chain()
    .focus()
    .insertContent(linkData.text + ' ')
    .setTextSelection({
      from: startPosition,
      to: startPosition + linkData.text.length,
    })
    .setLink({ href: linkData.url })
    .setTextSelection(startPosition + linkData.text.length + 1)
    .run();
};

export const findAndDeleteLink = (editor: Editor) => {
  editor.chain().focus().extendMarkRange('link').unsetLink().run();
};
