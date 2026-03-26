import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appIfHighRating]',
  standalone: true
})
export class IfHighRatingDirective {
  private hasView = false;

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) {}

  @Input() set appIfHighRating(rating: number) {
    if (rating > 4 && !this.hasView) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.hasView = true;
    } else if (rating <= 4 && this.hasView) {
      this.viewContainer.clear();
      this.hasView = false;
    }
  }
}