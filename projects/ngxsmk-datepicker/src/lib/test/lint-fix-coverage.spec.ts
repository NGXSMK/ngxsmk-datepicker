import { NgxsmkDatepickerComponent } from '../ngxsmk-datepicker';

interface DecoratorTarget {
  decorators: Array<{ args: Array<{ providers: unknown[] }> }>;
}

describe('NgxsmkDatepickerComponent Coverage Boost', () => {
  it('should patch metadata providers arrays', () => {
    const patchMetadataArrays = (
      NgxsmkDatepickerComponent as unknown as {
        _patchMetadataArrays: (target: DecoratorTarget, token: unknown, provider: unknown) => void;
      }
    )._patchMetadataArrays;
    const target: DecoratorTarget = {
      decorators: [{ args: [{ providers: [] }] }],
    };
    patchMetadataArrays(target, 'TOKEN', 'PROVIDER');
    expect(target.decorators[0].args[0].providers).toContain('PROVIDER');
  });

  it('should handle material support static call on metadata-only mock', () => {
    class MockComp {
      static decorators: Array<{ args: Array<{ providers: unknown[] }> }> = [{ args: [{ providers: [] }] }];
    }
    const token = { toString: () => 'MatFormFieldControl' };
    expect(() => NgxsmkDatepickerComponent.withMaterialSupport(token, MockComp)).not.toThrow();
    expect(MockComp.decorators[0].args[0].providers.length).toBeGreaterThan(0);
  });

  it('should detect environment-specific features gracefully', () => {
    // Check if private method doesn't crash
    const comp = Object.create(NgxsmkDatepickerComponent.prototype) as {
      touchService: { handleDateCellTouchStart: () => void };
      isIonicEnvironment: () => boolean;
    };
    comp.touchService = { handleDateCellTouchStart: () => {} }; // Mock touchService if needed
    expect(() => comp.isIonicEnvironment()).not.toThrow();
  });
});
