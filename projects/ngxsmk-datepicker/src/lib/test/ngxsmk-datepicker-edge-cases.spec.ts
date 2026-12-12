import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { NgxsmkDatepickerComponent } from '../ngxsmk-datepicker';

/**
 * Edge Cases & Comprehensive Coverage
 * Covers lifecycle hooks, selection modes, range/multiple edge cases, and form integration.
 */
describe('NgxsmkDatepickerComponent - Edge Cases & Comprehensive Coverage', () => {
  let component: NgxsmkDatepickerComponent;
  let fixture: ComponentFixture<NgxsmkDatepickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxsmkDatepickerComponent, ReactiveFormsModule],
      providers: [DatePipe],
    }).compileComponents();

    fixture = TestBed.createComponent(NgxsmkDatepickerComponent);
    component = fixture.componentInstance;
    component.inline = true;
    fixture.detectChanges();
  });

  describe('Component Lifecycle', () => {
    it('should initialize with default values', () => {
      expect(component.mode).toBe('single');
      expect(component.value).toBeNull();
      expect(component.inline).toBe(true);
    });

    it('should handle ngOnChanges with empty changes', () => {
      expect(() => component.ngOnChanges({})).not.toThrow();
    });

    it('should handle ngOnDestroy cleanly', () => {
      expect(() => component.ngOnDestroy()).not.toThrow();
    });
  });

  describe('Range Selection Edge Cases', () => {
    beforeEach(() => {
      component.mode = 'range';
      fixture.detectChanges();
    });

    it('should reset start date when an earlier date is clicked before completing range', () => {
      const later = new Date(2025, 5, 20);
      const earlier = new Date(2025, 5, 10);

      component.onDateClick(later);
      component.onDateClick(earlier);

      expect(component.startDate?.getDate()).toBe(10);
      expect(component.endDate).toBeNull();

      component.onDateClick(later);
      expect(component.startDate?.getDate()).toBe(10);
      expect(component.endDate?.getDate()).toBe(20);
    });

    it('should write and clear range values via ControlValueAccessor', () => {
      const start = new Date(2025, 5, 1);
      const end = new Date(2025, 5, 10);
      component.writeValue({ start, end });
      fixture.detectChanges();

      expect(component.startDate).toBeTruthy();
      expect(component.endDate).toBeTruthy();

      component.clearValue();
      expect(component.startDate).toBeNull();
      expect(component.endDate).toBeNull();
    });
  });

  describe('Multiple Selection Edge Cases', () => {
    beforeEach(() => {
      component.mode = 'multiple';
      fixture.detectChanges();
    });

    it('should toggle dates on and off in multiple mode', () => {
      const d1 = new Date(2025, 5, 5);
      const d2 = new Date(2025, 5, 12);

      component.onDateClick(d1);
      component.onDateClick(d2);
      expect(component.selectedDates.length).toBe(2);

      component.onDateClick(d1);
      expect(component.selectedDates.length).toBe(1);
      expect(component.selectedDates[0].getDate()).toBe(12);
    });
  });

  describe('Calendar Navigation Edge Cases', () => {
    it('should wrap year when navigating past December or before January', () => {
      component.currentYear = 2025;
      component.currentMonth = 11; // December
      component.changeMonth(1);
      expect(component.currentYear).toBe(2026);
      expect(component.currentMonth).toBe(0);

      component.changeMonth(-1);
      expect(component.currentYear).toBe(2025);
      expect(component.currentMonth).toBe(11);
    });
  });
});
