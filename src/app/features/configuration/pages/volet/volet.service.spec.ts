import { TestBed } from '@angular/core/testing';

import { VoletService } from './volet.service';

describe('VoletService', () => {
  let service: VoletService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VoletService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
