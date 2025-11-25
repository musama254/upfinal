import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TableWidgetProps {
  data: any[];
  columns: string[];
}

export function TableWidget({ data, columns }: TableWidgetProps) {
  if (!data || data.length === 0 || !columns || columns.length === 0) {
    return (
      <div className="flex items-center justify-center h-48 text-muted-foreground">
        No data available
      </div>
    );
  }

  return (
    <ScrollArea className="h-80 w-full rounded-md border">
      <Table>
        <TableHeader className="sticky top-0 bg-background">
          <TableRow>
            {columns.map((col) => (
              <TableHead key={col} className="font-semibold">
                {col}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.slice(0, 50).map((row, index) => (
            <TableRow key={index}>
              {columns.map((col) => (
                <TableCell key={col} className="font-mono text-sm">
                  {row[col]?.toString() || "-"}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </ScrollArea>
  );
}
