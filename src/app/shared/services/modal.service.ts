import { DOCUMENT } from '@angular/common';
import { ApplicationRef, ComponentFactoryResolver, ComponentRef, createComponent, EnvironmentInjector, inject, Inject, Injectable, Injector, TemplateRef, Type } from '@angular/core';
import { ModalComponent } from '../modal/modal/modal.component';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ModalService {

  private modalNotifier?: Subject<any>;
  private modalRef?: ComponentRef<ModalComponent>;

  constructor(
    private envInjector: EnvironmentInjector,
    private appRef: ApplicationRef,
    @Inject(DOCUMENT) private document: Document
  ) { }

  openModal<T>(component: Type<T>, options?: { size?: string; title?: string; data?: any }) {

    if (!this.modalRef) {
      this.modalRef = createComponent(ModalComponent, {
        environmentInjector: this.envInjector
      });
      this.appRef.attachView(this.modalRef.hostView);
    }
    this.modalRef.instance.modalContent.clear();
    this.modalRef.instance.type = 'modal';
    this.modalRef.instance.size = options?.size;
    this.modalRef.instance.title = options?.title;
    this.modalRef.instance.data = options?.data;
    this.modalRef.instance.closeEvent.subscribe((result) => this.close(result));
    const compRef = this.modalRef.instance.modalContent.createComponent(component, { environmentInjector: this.envInjector })
    compRef.changeDetectorRef.detectChanges()
    this.modalRef.hostView.detectChanges();
    const div = this.document.createElement('div');
    div.id = 'modalDiv';
    div.innerHTML = `<button style="display: none" id="myBtn" type="button" data-bs-toggle="modal" data-bs-target="#myCustomModal"></button>`;
    div.prepend(this.modalRef.location.nativeElement);
    this.document.body.appendChild(div);
    const btn = this.document.getElementById('myBtn');
    btn?.click();
    this.modalNotifier = new Subject();
    return this.modalNotifier?.asObservable();
  }

  openConfirmModal(message: string, options?: {
    confimText?: string; cancelText?: string;
    confimBtnColor?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark';
    cancelBtnColor?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'light' | 'dark'
  }) {
    if (!this.modalRef) {
      this.modalRef = createComponent(ModalComponent, {
        environmentInjector: this.envInjector
      });
      this.appRef.attachView(this.modalRef.hostView);
    }
    this.modalRef.instance.modalContent.clear();
    this.modalRef.instance.type = 'confirm';
    this.modalRef.instance.message = message;
    this.modalRef.instance.confirmText = options?.confimText;
    this.modalRef.instance.cancelText = options?.cancelText;
    this.modalRef.instance.confirmBtnColor = options?.confimBtnColor;
    this.modalRef.instance.cancelBtnColor = options?.cancelBtnColor;
    this.modalRef.instance.closeEvent.subscribe((result) => this.close(result));

    this.modalRef.hostView.detectChanges();
    const div = this.document.createElement('div');
    div.id = 'modalDiv';
    div.innerHTML = `<button style="display: none" id="myBtn" type="button" data-bs-toggle="modal" data-bs-target="#myCustomModal"></button>`;
    div.appendChild(this.modalRef.location.nativeElement);
    this.document.body.appendChild(div);
    const btn = this.document.getElementById('myBtn');
    btn?.click();
    this.modalNotifier = new Subject();
    return this.modalNotifier?.asObservable();
  }

  public closeModal(closeData: any) {
    this.modalRef?.instance.closeModal(closeData);
  }

  public modalData() {
    return this.modalRef?.instance.data;
  }

  private close(closeData?: any) {
    this.modalNotifier?.next(closeData);
    this.modalNotifier?.complete();
  }
}
