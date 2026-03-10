import { Component, HostListener, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  GridDataResult,
  DataStateChangeEvent,
  GridModule,
} from "@progress/kendo-angular-grid";
import { State, process } from "@progress/kendo-data-query";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CommonModule, GridModule],
  template: `
    <div
      style="
        padding: 24px;
        font-family: Arial, sans-serif;
        box-sizing: border-box;
      "
    >
      <h2 style="margin: 0 0 16px 0;">Notes</h2>

      <div style="margin-bottom: 12px; font-size: 14px; color: #555;">
        Rows per page based on available height: {{ state.take }}
      </div>

      <kendo-grid
        [data]="gridView"
        [pageable]="true"
        [pageSize]="state.take || 5"
        [skip]="state.skip || 0"
        [sort]="state.sort"
        [filter]="state.filter"
        [sortable]="true"
        [filterable]="true"
        [scrollable]="'none'"
        (dataStateChange)="onDataStateChange($event)"
      >
        <kendo-grid-column
          field="usageDates"
          title="Usage Date(s)"
          [width]="220"
        >
        </kendo-grid-column>

        <kendo-grid-column field="note" title="Note" [width]="300">
        </kendo-grid-column>

        <kendo-grid-column field="createdBy" title="Created By" [width]="180">
        </kendo-grid-column>

        <kendo-grid-column title="Actions" [width]="120">
          <ng-template kendoGridCellTemplate>
            <button
              type="button"
              style="
                border: none;
                background: transparent;
                cursor: pointer;
                font-size: 20px;
                line-height: 1;
              "
            >
              ⋮
            </button>
          </ng-template>
        </kendo-grid-column>
      </kendo-grid>
    </div>
  `,
})
export class AppComponent implements OnInit {
  public allNotes = [
    { usageDates: "Mar 03, 2026", note: "Note 1", createdBy: "System Admin" },
    { usageDates: "Mar 05, 2026", note: "Note 2", createdBy: "System Admin" },
    {
      usageDates: "Feb 08, 2026 - Feb 14, 2026",
      note: "Note 3",
      createdBy: "System Admin",
    },
    {
      usageDates: "Feb 03, 2026 - Mar 03, 2026",
      note: "Note 4",
      createdBy: "System Admin",
    },
    { usageDates: "Mar 04, 2026", note: "Note 5", createdBy: "System Admin" },
    { usageDates: "Mar 06, 2026", note: "Note 6", createdBy: "System Admin" },
    {
      usageDates: "Mar 07, 2026 - Mar 09, 2026",
      note: "Note 7",
      createdBy: "System Admin",
    },
    { usageDates: "Mar 10, 2026", note: "Note 8", createdBy: "System Admin" },
    { usageDates: "Mar 11, 2026", note: "Note 9", createdBy: "System Admin" },
    {
      usageDates: "Mar 12, 2026 - Mar 13, 2026",
      note: "Note 10",
      createdBy: "System Admin",
    },
    { usageDates: "Mar 14, 2026", note: "Note 11", createdBy: "System Admin" },
    { usageDates: "Mar 15, 2026", note: "Note 12", createdBy: "System Admin" },
    { usageDates: "Mar 16, 2026", note: "Note 13", createdBy: "System Admin" },
    { usageDates: "Mar 17, 2026", note: "Note 14", createdBy: "System Admin" },
    { usageDates: "Mar 18, 2026", note: "Note 15", createdBy: "System Admin" },
    { usageDates: "Mar 19, 2026", note: "Note 16", createdBy: "System Admin" },
    { usageDates: "Mar 20, 2026", note: "Note 17", createdBy: "System Admin" },
    { usageDates: "Mar 21, 2026", note: "Note 18", createdBy: "System Admin" },
    { usageDates: "Mar 22, 2026", note: "Note 19", createdBy: "System Admin" },
    { usageDates: "Mar 23, 2026", note: "Note 20", createdBy: "System Admin" },
  ];

  public gridView: GridDataResult = { data: [], total: 0 };

  public state: State = {
    skip: 0,
    take: 5,
    sort: [],
    filter: undefined,
  };

  private readonly topSpace = 220;
  private readonly pagerHeight = 56;
  private readonly headerHeight = 36;
  private readonly rowHeight = 36;
  private readonly minRows = 5;

  ngOnInit(): void {
    this.updatePageSizeFromHeight();
  }

  @HostListener("window:resize")
  public onResize(): void {
    this.updatePageSizeFromHeight();
  }

  public onDataStateChange(state: DataStateChangeEvent): void {
    this.state = {
      ...this.state,
      ...state,
    };
    this.loadGrid();
  }

  private updatePageSizeFromHeight(): void {
    const availableHeight =
      window.innerHeight - this.topSpace - this.pagerHeight - this.headerHeight;

    const newTake = Math.max(
      this.minRows,
      Math.floor(availableHeight / this.rowHeight)
    );

    if (newTake !== this.state.take) {
      const firstVisibleItemIndex = this.state.skip || 0;

      this.state = {
        ...this.state,
        take: newTake,
        skip: Math.floor(firstVisibleItemIndex / newTake) * newTake,
      };
    }

    this.loadGrid();
  }

  private loadGrid(): void {
    this.gridView = process(this.allNotes, this.state);
  }
}