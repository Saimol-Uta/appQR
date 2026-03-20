import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientsCreat } from './clients-creat';

describe('ClientsCreat', () => {
  let component: ClientsCreat;
  let fixture: ComponentFixture<ClientsCreat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientsCreat],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientsCreat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
