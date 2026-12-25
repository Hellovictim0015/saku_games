'use client';

import Image from '@tiptap/extension-image';
import TextAlign from '@tiptap/extension-text-align';
import { Color, TextStyle } from '@tiptap/extension-text-style';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useRef } from 'react';

const SWATCHES = ['#0b1b33', '#0b6fd8', '#c2255c', '#d9363e', '#c77700', '#2f9e44', '#7048e8', '#51607a'];

export default function RichEditor({ initial, onChange }: { initial: string; onChange: (html: string) => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ link: { openOnClick: false } }),
      TextStyle,
      Color,
      Image,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
    ],
    content: initial,
    immediatelyRender: false,
    shouldRerenderOnTransaction: true, // keeps the toolbar highlight in sync
    editorProps: { attributes: { class: 'blog-content', 'aria-label': 'Article text' } },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });
  if (!editor) return <div className="ed-box">Loading editor…</div>;

  const run = () => editor.chain().focus();
  const btn = (label: React.ReactNode, title: string, action: () => void, on = false) => (
    <button type="button" title={title} aria-label={title} aria-pressed={on} className={on ? 'on' : ''} onClick={action}>{label}</button>
  );
  const level = [1, 2, 3, 4, 5, 6].find((l) => editor.isActive('heading', { level: l })) || 0;

  function link() {
    const url = window.prompt('Link address (leave empty to remove)', editor!.getAttributes('link').href || 'https://');
    if (url === null) return;
    if (!url || url === 'https://') run().extendMarkRange('link').unsetLink().run();
    else run().extendMarkRange('link').setLink({ href: url }).run();
  }

  async function upload(file?: File) {
    if (!file) return;
    const fd = new FormData();
    fd.set('image', file);
    const r = await fetch('/api/admin/blog-image', { method: 'POST', body: fd }).catch(() => null);
    const data = await r?.json().catch(() => null);
    if (!r?.ok) return window.alert(data?.error || 'Image upload failed');
    run().setImage({ src: data.url, alt: file.name.replace(/\.\w+$/, '') }).run();
  }

  return (
    <div className="ed-box">
      <div className="ed-bar" role="toolbar" aria-label="Formatting">
        <select
          aria-label="Text style"
          value={level}
          onChange={(e) => {
            const l = Number(e.target.value) as 0 | 1 | 2 | 3 | 4 | 5 | 6;
            if (l) run().setHeading({ level: l }).run();
            else run().setParagraph().run();
          }}
        >
          <option value={0}>Paragraph</option>
          {[1, 2, 3, 4, 5, 6].map((l) => <option key={l} value={l}>Heading {l} (H{l})</option>)}
        </select>
        {btn(<b>B</b>, 'Bold', () => run().toggleBold().run(), editor.isActive('bold'))}
        {btn(<i>I</i>, 'Italic', () => run().toggleItalic().run(), editor.isActive('italic'))}
        {btn(<u>U</u>, 'Underline', () => run().toggleUnderline().run(), editor.isActive('underline'))}
        {btn(<s>S</s>, 'Strikethrough', () => run().toggleStrike().run(), editor.isActive('strike'))}
        <span className="ed-colors">
          {SWATCHES.map((c) => (
            <button key={c} type="button" className="ed-swatch" style={{ background: c }} title={'Text colour ' + c} aria-label={'Text colour ' + c} onClick={() => run().setColor(c).run()} />
          ))}
          <input type="color" title="Any colour" aria-label="Any colour" onChange={(e) => run().setColor(e.target.value).run()} />
          {btn('⌫', 'Remove colour', () => run().unsetColor().run())}
        </span>
        {btn('• List', 'Bullet list', () => run().toggleBulletList().run(), editor.isActive('bulletList'))}
        {btn('1. List', 'Numbered list', () => run().toggleOrderedList().run(), editor.isActive('orderedList'))}
        {btn('❝', 'Quote', () => run().toggleBlockquote().run(), editor.isActive('blockquote'))}
        {(['left', 'center', 'right'] as const).map((a) => (
          <span key={a}>{btn(a[0].toUpperCase() + a.slice(1), 'Align ' + a, () => run().setTextAlign(a).run(), editor.isActive({ textAlign: a }))}</span>
        ))}
        {btn('Link', 'Add link', link, editor.isActive('link'))}
        {btn('Image', 'Insert image', () => fileRef.current?.click())}
        {btn('―', 'Divider line', () => run().setHorizontalRule().run())}
        {btn('↶', 'Undo', () => run().undo().run())}
        {btn('↷', 'Redo', () => run().redo().run())}
        <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" hidden onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ''; }} />
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
