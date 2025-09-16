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
                // Adjust coordinates if safe area is enabled and insets are available
                let adjustedX = x;
                let adjustedY = y;
                if (useSafeArea && safeAreaInsets) {
                    // Adjust position relative to the safe area
                    adjustedX = x - safeAreaInsets.left;
                    adjustedY = y - safeAreaInsets.top;
                }
                changeSpot({ height, width, x: adjustedX, y: adjustedY });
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