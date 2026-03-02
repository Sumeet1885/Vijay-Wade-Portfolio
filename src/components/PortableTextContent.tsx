import type { PortableTextBlock } from '../types/blog';

export function PortableTextContent({ blocks }: { blocks?: PortableTextBlock[] }) {
  if (!blocks?.length) {
    return null;
  }

  return (
    <div className="space-y-4 text-zinc-300 leading-relaxed">
      {blocks.map((block) => {
        const text = block.children?.map((child) => child.text).join(' ') ?? '';

        if (block.style === 'h2') {
          return <h2 key={block._key} className="text-2xl font-bold text-white">{text}</h2>;
        }

        if (block.style === 'h3') {
          return <h3 key={block._key} className="text-xl font-semibold text-white">{text}</h3>;
        }

        return <p key={block._key}>{text}</p>;
      })}
    </div>
  );
}
