import { cn } from '@/lib/cn';

interface TableProps {
  className?: string;
  headers: (string | React.ReactNode)[];
  children: React.ReactNode;
}

export function Table({ headers, children, className }: TableProps) {
  return (
    <div className={cn('w-full overflow-hidden rounded-lg border border-border-default', className)}>
      <table className="min-w-full divide-y divide-border-default bg-bg-surface">
        <thead className="bg-bg-elevated">
          <tr>
            {headers.map((header, i) => (
              <th
                key={i}
                scope="col"
                className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle bg-bg-surface">
          {children}
        </tbody>
      </table>
    </div>
  );
}

export function TableRow({ children, className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr className={cn('hover:bg-bg-elevated/50 transition-colors', className)} {...props}>
      {children}
    </tr>
  );
}

export function TableCell({ children, className, ...props }: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={cn('px-4 py-3 text-sm text-text-primary whitespace-nowrap', className)} {...props}>
      {children}
    </td>
  );
}
