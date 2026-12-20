import { useEffect, useRef, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [readyToFinish, setReadyToFinish] = useState(false);
  const completionStarted = useRef(false);

  useEffect(() => {
    if (percent >= 100 && !completionStarted.current) {
      completionStarted.current = true;
      setReadyToFinish(true);
    }
  }, [percent]);

  useEffect(() => {
    if (!readyToFinish) return;
    let t2: number | undefined;
    const t1 = window.setTimeout(() => {
      setLoaded(true);
      t2 = window.setTimeout(() => {
        setIsLoaded(true);
      }, 280);
    }, 150);
    return () => {
      window.clearTimeout(t1);
      if (t2) window.clearTimeout(t2);
    };
  }, [readyToFinish]);

  useEffect(() => {
    if (!isLoaded) return;
    let active = true;
    let finishTimer: number | undefined;
    import("./utils/initialFX").then((module) => {
      if (!active) return;
      setClicked(true);
      finishTimer = window.setTimeout(() => {
        if (!active) return;
        if (module.initialFX) {
          module.initialFX();
        }
        setIsLoading(false);
      }, 450);
    });
    return () => {
      active = false;
      if (finishTimer) window.clearTimeout(finishTimer);
    };
  }, [isLoaded, setIsLoading]);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          Surya Pratap
        </a>
        <div className={`loaderGame ${clicked && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span>Web Developer</span> <span>AI-Assisted Builder</span>
            <span>Web Developer</span> <span>AI-Assisted Builder</span>
          </Marquee>
        </div>
        <div
          className={`loading-wrap ${clicked && "loading-clicked"}`}
          onMouseMove={(e) => handleMouseMove(e)}
        >
          <div className="loading-hover"></div>
          <div className={`loading-button ${loaded && "loading-complete"}`}>
            <div className="loading-container">
              <div className="loading-content">
                <div className="loading-content-in">
                  Loading <span>{percent}%</span>
                </div>
              </div>
              <div className="loading-box"></div>
            </div>
            <div className="loading-content2">
              <span>Welcome</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent: number = 0;

  let interval = window.setInterval(() => {
    if (percent < 75) {
      const rand = 6 + Math.round(Math.random() * 8);
      percent = Math.min(75, percent + rand);
      setLoading(percent);
    } else if (percent < 94) {
      percent += 1;
      setLoading(percent);
    } else {
      window.clearInterval(interval);
    }
  }, 60);

  function cancel() {
    window.clearInterval(interval);
  }

  function clear() {
    window.clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      window.clearInterval(interval);
      if (percent >= 100) {
        resolve(100);
        return;
      }
      interval = window.setInterval(() => {
        if (percent < 100) {
          percent = Math.min(100, percent + 8);
          setLoading(percent);
        } else {
          window.clearInterval(interval);
          resolve(percent);
        }
      }, 12);
    });
  }
  return { loaded, percent, clear, cancel };
};
