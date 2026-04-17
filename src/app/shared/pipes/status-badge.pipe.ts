import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'statusBadge', standalone: true })
export class StatusBadgePipe implements PipeTransform {
  transform(status: string): string {
    const map: Record<string, string> = {
      pending: 'badge badge-pending',
      confirmed: 'badge badge-confirmed',
      completed: 'badge badge-completed',
      cancelled: 'badge badge-cancelled',
    };
    return map[status] ?? 'badge';
  }
}
