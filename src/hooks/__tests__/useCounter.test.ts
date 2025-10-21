import {renderHook, act} from '@testing-library/react-native';
import {useCounter} from '../useCounter';

describe('useCounter Hook', () => {
  describe('Initialization', () => {
    it('initializes with default value of 0', () => {
      const {result} = renderHook(() => useCounter());

      expect(result.current.count).toBe(0);
    });

    it('initializes with custom initial value', () => {
      const {result} = renderHook(() => useCounter(10));

      expect(result.current.count).toBe(10);
    });
  });

  describe('Increment', () => {
    it('increments count by 1', () => {
      const {result} = renderHook(() => useCounter(0));

      act(() => {
        result.current.increment();
      });

      expect(result.current.count).toBe(1);
    });

    it('increments multiple times', () => {
      const {result} = renderHook(() => useCounter(0));

      act(() => {
        result.current.increment();
        result.current.increment();
        result.current.increment();
      });

      expect(result.current.count).toBe(3);
    });
  });

  describe('Decrement', () => {
    it('decrements count by 1', () => {
      const {result} = renderHook(() => useCounter(5));

      act(() => {
        result.current.decrement();
      });

      expect(result.current.count).toBe(4);
    });

    it('can decrement below zero', () => {
      const {result} = renderHook(() => useCounter(0));

      act(() => {
        result.current.decrement();
      });

      expect(result.current.count).toBe(-1);
    });

    it('decrements multiple times', () => {
      const {result} = renderHook(() => useCounter(10));

      act(() => {
        result.current.decrement();
        result.current.decrement();
        result.current.decrement();
      });

      expect(result.current.count).toBe(7);
    });
  });

  describe('Reset', () => {
    it('resets to initial value', () => {
      const {result} = renderHook(() => useCounter(5));

      act(() => {
        result.current.increment();
        result.current.increment();
      });

      expect(result.current.count).toBe(7);

      act(() => {
        result.current.reset();
      });

      expect(result.current.count).toBe(5);
    });

    it('resets to 0 when no initial value provided', () => {
      const {result} = renderHook(() => useCounter());

      act(() => {
        result.current.increment();
        result.current.increment();
      });

      expect(result.current.count).toBe(2);

      act(() => {
        result.current.reset();
      });

      expect(result.current.count).toBe(0);
    });
  });

  describe('SetCount', () => {
    it('sets count to specific value', () => {
      const {result} = renderHook(() => useCounter(0));

      act(() => {
        result.current.setCount(42);
      });

      expect(result.current.count).toBe(42);
    });

    it('overwrites previous count', () => {
      const {result} = renderHook(() => useCounter(10));

      act(() => {
        result.current.increment();
        result.current.setCount(100);
      });

      expect(result.current.count).toBe(100);
    });
  });

  describe('Combined Operations', () => {
    it('handles mixed operations correctly', () => {
      const {result} = renderHook(() => useCounter(0));

      act(() => {
        result.current.increment(); // 1
        result.current.increment(); // 2
        result.current.decrement(); // 1
        result.current.setCount(10); // 10
        result.current.increment(); // 11
        result.current.reset(); // 0
      });

      expect(result.current.count).toBe(0);
    });
  });
});
