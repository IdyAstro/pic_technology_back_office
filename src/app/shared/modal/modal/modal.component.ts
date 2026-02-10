import { Component, ElementRef, EventEmitter, Input, Output, ViewChild, ViewContainerRef } from '@angular/core';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css'
})
export class ModalComponent  {

  @Input() size?: string;
  @Input() title?: string;
  @Input() data?: any;
  @Input() message?: string;
  @Input() confirmText?: string;
  @Input() cancelText?: string;
  @Input() type: 'modal' | 'confirm' = 'modal';
  @Input() confirmBtnColor?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';
  @Input() cancelBtnColor?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';

  @Output() closeEvent = new EventEmitter();

  @ViewChild('modalContent', { read: ViewContainerRef, static: true }) modalContent!: ViewContainerRef;

  private closeDate?: Partial<unknown>;

  constructor(private elementRef: ElementRef) { }

  protected close(data?: any): void {
    this.elementRef.nativeElement.remove();
    document.getElementById('modalDiv')?.remove();
    if(data){
      this.closeEvent.emit(data);
    }else{
      this.closeEvent.emit(this.closeDate);
      this.closeDate = undefined;
    }
  }
  
  closeModal(data?: any): void {
    this.closeDate = data;
    document.getElementById('my-modal-close')?.click();
  }
}
