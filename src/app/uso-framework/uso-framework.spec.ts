import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsoFramework } from './uso-framework';

describe('UsoFramework', () => {
  let component: UsoFramework;
  let fixture: ComponentFixture<UsoFramework>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsoFramework]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsoFramework);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
