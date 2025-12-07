import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProbandoProbando } from './probando-probando';

describe('ProbandoProbando', () => {
  let component: ProbandoProbando;
  let fixture: ComponentFixture<ProbandoProbando>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProbandoProbando]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProbandoProbando);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
