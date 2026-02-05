import { Pipe, PipeTransform } from '@angular/core';
import { Iplayer } from '../model/players';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {
  transform(value: Iplayer[], searchVal: string, selectedVal: string): Iplayer[] {

    if (!value) return [];
    if (!searchVal) return value;

    searchVal = searchVal.toLowerCase();

    return value.filter(p => {
      return p.name.toLowerCase().includes(searchVal) ||
        p.country.toLowerCase().includes(searchVal) ||
        p.role.toLowerCase().includes(searchVal);
    })
  }
}
