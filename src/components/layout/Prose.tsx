import { Rich } from './Rich';

export function Intro({ text }: { text: string }) {
  return (
    <p className="prose-body">
      <Rich text={text} />
    </p>
  );
}

export function SubHeading({ children }: { children: string }) {
  return <h3 className="mt-12 text-2xl md:text-3xl">{children}</h3>;
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item) => (
        <li key={item}>
          <Rich text={item} />
        </li>
      ))}
    </ul>
  );
}
