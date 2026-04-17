import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'search', standalone: true })
export class SearchPipe implements PipeTransform {
  transform(items: any[], searchText: string, fields: string[]): any[] {
    if (!items || !searchText || !fields.length) return items;
    const lower = searchText.toLowerCase();
    return items.filter(item =>
      fields.some(field => {
        const val = item[field];
        return val && String(val).toLowerCase().includes(lower);
      })
    );
  }
}
