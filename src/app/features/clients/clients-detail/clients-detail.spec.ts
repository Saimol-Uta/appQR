import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientsDetail } from './clients-detail';

describe('ClientsDetail', () => {
  let component: ClientsDetail;
  let fixture: ComponentFixture<ClientsDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientsDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientsDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
