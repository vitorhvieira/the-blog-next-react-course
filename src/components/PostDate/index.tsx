import { formatDateTime, formatRelativeDate } from "@/utils/format-datetime";

type Props = {
  dateTime: string;
};

export function PostDate({ dateTime }: Props) {
  return (
    <time
      className="text-slate-600 text-sm/tight"
      dateTime={dateTime}
      title={formatRelativeDate(dateTime)}
    >
      {formatDateTime(dateTime)}
    </time>
  );
}
