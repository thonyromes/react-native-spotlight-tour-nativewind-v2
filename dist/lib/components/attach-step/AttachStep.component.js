import { cloneElement, useCallback, useContext, useEffect, useRef, } from "react";
import { SpotlightTourContext } from "../../SpotlightTour.context";
/**
 * React functional component used to attach and step to another component by
 * only wrapping it. Use its props to customize the behavior.
 *
 * @param props the component props
 * @returns an AttachStep React element
 */
export function AttachStep({ children, index }) {
    const { changeSpot, current, safeAreaInsets, useSafeArea } = useContext(SpotlightTourContext);
    const ref = useRef(null);
    const updateSpot = useCallback(() => {
        const indexes = typeof index === "number" ? [index] : index;
        if (current !== undefined && indexes.includes(current)) {
            ref.current?.measureInWindow((x, y, width, height) => {
                if (useSafeArea && safeAreaInsets) {
                    const adjustedY = y + (safeAreaInsets?.top ?? 0);
                    changeSpot({ height, width, x, y: adjustedY });
                }
                else {
                    changeSpot({ height, width, x, y });
                }
            });
        }
    }, [changeSpot, current, JSON.stringify(index), useSafeArea, safeAreaInsets]);
    const onLayout = useCallback((event) => {
        updateSpot();
        children.props.onLayout?.(event);
    }, [updateSpot, children.props.onLayout]);
    useEffect(() => {
        updateSpot();
    }, [updateSpot]);
    return cloneElement(children, { ...children.props, onLayout, ref }, children.props?.children);
}
//# sourceMappingURL=AttachStep.component.js.map