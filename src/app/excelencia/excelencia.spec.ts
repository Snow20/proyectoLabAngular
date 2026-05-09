import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Excelencia } from './excelencia';

describe('Excelencia', () => {
  let component: Excelencia;
  let fixture: ComponentFixture<Excelencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Excelencia],
    }).compileComponents();

    fixture = TestBed.createComponent(Excelencia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
