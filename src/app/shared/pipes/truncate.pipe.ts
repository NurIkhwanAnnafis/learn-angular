import { Pipe, PipeTransform } from '@angular/core';

/**
 * Custom pure pipe. Pure pipes only re-run when their input reference
 * changes, which is cheap and safe for simple string transforms like this.
 */
@Pipe({
  name: 'truncate',
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 20, suffix = '…'): string {
    if (!value || value.length <= limit) {
      return value;
    }
    return value.slice(0, limit).trimEnd() + suffix;
  }
}
