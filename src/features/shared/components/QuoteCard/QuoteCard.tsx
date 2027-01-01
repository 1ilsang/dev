import classNames from 'classnames';

type QuoteCardProps = {
  children: React.ReactNode;
  className?: string;
  /** 한두 줄짜리 짧은 말에 쓰는 작은 카드 */
  compact?: boolean;
  /** 언제, 어디에 남긴 말인지 */
  source?: string;
};

/**
 * 누군가의 말이나 예전에 쓴 글을 그대로 옮길 때 쓰는 카드.
 * 짧은 참조는 마크다운 인용(>)을 쓴다.
 */
export const QuoteCard = ({
  children,
  className,
  compact = false,
  source,
}: QuoteCardProps) => (
  <div
    className={classNames(
      'relative overflow-hidden border border-base/40 bg-sidebar',
      compact
        ? 'my-5 rounded-xl py-3 pl-12 pr-5 [&_blockquote>p]:my-0'
        : 'my-8 rounded-2xl px-6 pt-12 pb-5 min-[790px]:px-10',
      className,
    )}
  >
    <span
      aria-hidden="true"
      className={classNames(
        'absolute font-serif leading-none text-highlight select-none',
        compact
          ? 'left-4 top-3 text-4xl'
          : 'left-5 top-3 text-7xl min-[790px]:left-9',
      )}
    >
      “
    </span>
    <blockquote className="text-white">{children}</blockquote>
    {source && (
      <p className="mt-2 text-right text-sm text-sub-blue">{source}</p>
    )}
  </div>
);
