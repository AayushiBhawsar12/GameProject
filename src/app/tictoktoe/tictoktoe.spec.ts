import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tictoktoe } from './tictoktoe';

describe('Tictoktoe', () => {
  let component: Tictoktoe;
  let fixture: ComponentFixture<Tictoktoe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tictoktoe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tictoktoe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
