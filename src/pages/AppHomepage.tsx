import { HOMEPAGE_BLOCKS } from '../data/homepage';
import { BlockRenderer } from '../components/blocks/BlockRenderer';

export function AppHomepage() {
  return (
    <div className="pt-8">
      {HOMEPAGE_BLOCKS.map(block => (
        <BlockRenderer key={block.id} block={block} />
      ))}
    </div>
  );
}
