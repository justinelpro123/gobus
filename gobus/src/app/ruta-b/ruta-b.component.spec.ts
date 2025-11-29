import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RutaBComponent } from './ruta-b.component';

describe('RutaBComponent', () => {
  let component: RutaBComponent;
  let fixture: ComponentFixture<RutaBComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RutaBComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RutaBComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
