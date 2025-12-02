import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PracticeApp } from './practice-app';

describe('PracticeApp', () => {
  let component: PracticeApp;
  let fixture: ComponentFixture<PracticeApp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PracticeApp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PracticeApp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
