import classNames from 'classnames';

type QuoteCardProps = {
  children: React.ReactNode;
  className?: string;
  /** 언제, 어디에 남긴 말인지 */
  source?: string;
};

/**
 * 누군가의 말이나 예전에 쓴 글을 그대로 옮길 때 쓰는 카드.
 * 짧은 참조는 마크다운 인용(>)을 쓴다.
 */
export const QuoteCard = ({ children, className, source }: QuoteCardProps) => (
  <div
    className={classNames(
      'relative my-8 overflow-hidden rounded-2xl border border-base/40 bg-sidebar',
      'px-6 pt-12 pb-5 min-[790px]:px-10',
      className,
    )}
  >
    <span
      aria-hidden="true"
      className="absolute left-5 top-3 font-serif text-7xl leading-none text-highlight select-none min-[790px]:left-9"
    >
      “
    </span>
    <blockquote className="text-white">{children}</blockquote>
    {source && (
      <p className="mt-2 text-right text-sm text-sub-blue">{source}</p>
    )}
  </div>
);
