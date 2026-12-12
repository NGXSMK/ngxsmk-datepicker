import { TestBed, ComponentFixture } from '@angular/core/testing';
import { DatePipe } from '@angular/common';
import { NgxsmkDatepickerComponent } from '../ngxsmk-datepicker';

/**
 * Error Handling and Boundary Condition Tests
 * Verifies invalid inputs, null/undefined values, boundary dates, and defensive state transitions.
 */
describe('NgxsmkDatepicker - Error Handling & Boundary Conditions', () => {
  let component: NgxsmkDatepickerComponent;
  let fixture: ComponentFixture<NgxsmkDatepickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxsmkDatepickerComponent],
      providers: [DatePipe],
    }).compileComponents();

    fixture = TestBed.createComponent(NgxsmkDatepickerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Invalid Date Inputs', () => {
    it('should handle null writeValue gracefully', () => {
      component.writeValue(null);
      fixture.detectChanges();

      expect(component.selectedDate).toBeNull();
      expect(() => fixture.detectChanges()).not.toThrow();
    });

    it('should handle undefined writeValue gracefully', () => {
      component.writeValue(undefined as unknown as null);
      fixture.detectChanges();

      expect(() => fixture.detectChanges()).not.toThrow();
    });

    it('should handle invalid Date objects gracefully', () => {
      component.writeValue(new Date('invalid'));
      fixture.detectChanges();

      expect(() => fixture.detectChanges()).not.toThrow();
    });

    it('should reject invalid typed input on blur with a validation error', () => {
      component.allowTyping = true;
      fixture.detectChanges();

      const input = fixture.nativeElement.querySelector('input.ngxsmk-display-input') as HTMLInputElement;
      input.value = 'not-a-valid-date';
      input.dispatchEvent(new FocusEvent('blur'));
      fixture.detectChanges();

      expect(component.validationErrorMessage).toBeTruthy();
    });
  });

  describe('Min/Max Boundary Constraints', () => {
    it('should mark dates before minDate as disabled', () => {
      const min = new Date(2025, 5, 10);
      component.minDate = min;
      component.ngOnChanges({
        minDate: {
          previousValue: null,
          currentValue: min,
          firstChange: true,
          isFirstChange: () => true,
        },
      });
      fixture.detectChanges();

      expect(component.isDateDisabled(new Date(2025, 5, 9))).toBe(true);
      expect(component.isDateDisabled(new Date(2025, 5, 10))).toBe(false);
    });

    it('should mark dates after maxDate as disabled', () => {
      const max = new Date(2025, 5, 20);
      component.maxDate = max;
      component.ngOnChanges({
        maxDate: {
          previousValue: null,
          currentValue: max,
          firstChange: true,
          isFirstChange: () => true,
        },
      });
      fixture.detectChanges();

      expect(component.isDateDisabled(new Date(2025, 5, 21))).toBe(true);
      expect(component.isDateDisabled(new Date(2025, 5, 20))).toBe(false);
    });

    it('should handle inverted minDate > maxDate without throwing', () => {
      component.minDate = new Date(2025, 6, 1);
      component.maxDate = new Date(2025, 5, 1);
      expect(() => {
        component.generateCalendar();
        fixture.detectChanges();
      }).not.toThrow();
    });
  });

  describe('Disabled State & Lifecycle Safety', () => {
    it('should ignore toggleCalendar when disabled', () => {
      component.setDisabledState(true);
      fixture.detectChanges();

      component.toggleCalendar();
      expect(component.isCalendarOpen).toBe(false);
    });

    it('should close calendar when transitioning to disabled', () => {
      component.toggleCalendar();
      expect(component.isCalendarOpen).toBe(true);

      component.setDisabledState(true);
      fixture.detectChanges();
      expect(component.isCalendarOpen).toBe(false);
    });

    it('should ignore clearValue when disabled', () => {
      const date = new Date(2025, 5, 15);
      component.writeValue(date);
      component.setDisabledState(true);

      component.clearValue();
      expect(component.selectedDate).toBeTruthy();
    });

    it('should clean up safely on ngOnDestroy even if calendar is open', () => {
      component.toggleCalendar();
      expect(() => component.ngOnDestroy()).not.toThrow();
    });
  });

  describe('Leap Years & Month Boundaries', () => {
    it('should render February 29 on leap years and not on non-leap years', () => {
      component.currentYear = 2024;
      component.currentMonth = 1; // February
      component.generateCalendar();
      const leapDays = component.daysInMonth.filter((d): d is Date => d !== null && d.getMonth() === 1);
      expect(leapDays.length).toBe(29);

      component.currentYear = 2025;
      component.currentMonth = 1;
      component.generateCalendar();
      const nonLeapDays = component.daysInMonth.filter((d): d is Date => d !== null && d.getMonth() === 1);
      expect(nonLeapDays.length).toBe(28);
    });
  });
});
