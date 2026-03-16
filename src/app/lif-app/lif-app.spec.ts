import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LifApp } from './lif-app';

describe('LifApp', () => {
  let component: LifApp;
  let fixture: ComponentFixture<LifApp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LifApp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LifApp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
