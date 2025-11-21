
export declare class MenuItem {
    
    /**
     * Item Title
     * @type {string}
     */
     title: string;
     /**
      * Item relative link (for routerLink)
      * @type {string}
      */
     link?: string;
     /**
      * Item URL (absolute)
      * @type {string}
      */
     url?: string;
     /**
      * Icon class name or icon config object
      * @type {string}
      */
     icon?: string;
     /**
      * Expanded by default
      * @type {boolean}
      */
     expanded?: boolean;
     /**
      * Children items
      * @type {List<MenuItem>}
      */
     children?: MenuItem[];
    //  /**
    //   * HTML Link target
    //   * @type {string}
    //   */
    //  target?: string;
    //  /**
    //   * Hidden Item
    //   * @type {boolean}
    //   */
    //  hidden?: boolean;
    //  /**
    //   * Item is selected when partly or fully equal to the current url
    //   * @type {string}
    //   */
    //  pathMatch?: 'full' | 'prefix';
    //  /**
    //   * Where this is a home item
    //   * @type {boolean}
    //   */
    //  home?: boolean;
    //  /**
    //   * Whether the item is just a group (non-clickable)
    //   * @type {boolean}
    //   */
    //  group?: boolean;
    //  /** Whether the item skipLocationChange is true or false
    //   *@type {boolean}
    //   */
    //  skipLocationChange?: boolean;
    //  /** Map of query parameters
    //   *@type {Params}
    //   */
    //  queryParams?: Params;
    //  queryParamsHandling?: QueryParamsHandling;
    //  parent?: MenuItem;
     selected?: boolean;
     data?: any;
    //  fragment?: string;
    //  preserveFragment?: boolean;
    //  /**
    //   * @returns item parents in top-down order
    //   */
    //  static getParents(item: MenuItem): MenuItem[];
    //  static isParent(item: MenuItem, possibleChild: MenuItem): boolean;
}