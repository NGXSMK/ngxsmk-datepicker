import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PLATFORM_ID } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NgxsmkDatepickerComponent } from '../ngxsmk-datepicker';
import { measureSync } from '../utils/performance-testing.utils';

/**
 * Performance Tests
 * Verifies calendar generation speed for single and multi-month configurations.
 */
describe('Performance Tests', () => {
  let component: NgxsmkDatepickerComponent;
  let fixture: ComponentFixture<NgxsmkDatepickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxsmkDatepickerComponent],
      providers: [DatePipe, { provide: PLATFORM_ID, useValue: 'browser' }],
    }).compileComponents();

    fixture = TestBed.createComponent(NgxsmkDatepickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Calendar Generation Performance', () => {
    it('should generate single month calendar quickly', () => {
      component.calendarCount = 1;
      const result = measureSync('single-month-generation', () => {
        component.generateCalendar();
      });

      expect(component.daysInMonth.length).toBeGreaterThanOrEqual(28);
      expect(result.duration).toBeLessThan(200);
    });

    it('should generate multi-month calendar efficiently', () => {
      component.calendarCount = 3;
      const result = measureSync('multi-month-generation', () => {
        component.generateCalendar();
      });

      expect(component.multiCalendarMonths.length).toBe(3);
      expect(result.duration).toBeLessThan(400);
    });

    it('should handle rapid month navigation without degradation', () => {
      const result = measureSync('rapid-month-navigation', () => {
        for (let i = 0; i < 12; i++) {
          component.currentMonth = i;
        }
      });

      expect(component.currentMonth).toBe(11);
      expect(result.duration).toBeLessThan(500);
    });
  });
});
