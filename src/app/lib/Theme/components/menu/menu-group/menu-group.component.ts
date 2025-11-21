import { Component, Input, OnChanges, OnInit } from '@angular/core';

@Component({
  selector: 'ngx-menu-group',
  templateUrl: './menu-group.component.html',
  styleUrls: ['./menu-group.component.scss']
})
export class MenuGroupComponent implements OnInit, OnChanges {  
  // @Input() item: NbMenuItem; 
  @Input() item: any;
  @Input() compact: boolean = false;
  @Input() link: string;

  childActive: boolean;

  constructor() {}

  ngOnInit(): void {
  }

  ngOnChanges() {
    this.childActive = this.link?.includes(this.item.link) || this.findInChildren(this.item.children || []);
    this.item.expanded = this.childActive;
  }

  findInChildren(items: any[]): boolean {
    for(let i = 0 ; i < items.length ; i++) {
      const item = items[i];

      if (this.link?.includes(item.link))
        return true;
      else if (item.children)
        return this.findInChildren(item.children);
      else
        continue;
    }

    return false;
  }

  toggleChildActive(child: any) {
    this.item.children.forEach((c: any) => c.active = false);
    child.active = !child.active;
}

  toggleExpansion(expanded: boolean) {
    if (this.item.children) {
      this.item.children.forEach((child: any) => {
          child.active = false;
      });
  }
    this.item.expanded = !expanded;
  }
}
