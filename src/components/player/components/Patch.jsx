/* eslint-disable react/prop-types */
import { useCallback } from "react";
import { Entity } from "aframe-react";

const Patch = ({ settings }) => {
  const PatchBody = useCallback(() => {
    const patchOpacity = settings.patchOpacity ?? 1;
    const patchEnabled = settings.timeTherapy != 0 && settings.timeTherapy !== null;

    return (
      <>
        {patchEnabled && (
          <Entity
            primitive="a-sky"
            color="black"
            radius="10"
            stereo={settings.eye === "right" ? "eye: right" : "eye: left"}
            material={`
              color: black;
              opacity: ${patchOpacity};
              shader: flat;
              fog: false
            `}
          />
        )}
        {settings.dicopticMode && patchEnabled && (
          <Entity
            primitive="a-sky"
            color="black"
            radius="10"
            stereo={settings.eye === "right" ? "eye: left" : "eye: right"}
            material={`
              color: black;
              opacity: ${settings.dicopticContrast ?? 0.5};
              shader: flat;
              fog: false
            `}
          />
        )}
      </>
    );
  }, [
    settings.eye,
    settings.timeTherapy,
    settings.patchOpacity,
    settings.dicopticMode,
    settings.dicopticContrast,
  ]);

  return <PatchBody />;
};

export default Patch;
