"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { flow } from "@/lib/flow";
import { haptic } from "@/lib/haptics";
import styles from "./Instruction.module.css";

const minSwipe = 50;
const hapticSwipe = 20;
const chapters = [...new Set(flow.map((page) => page.chapter))];
const end = { href: "/indstillinger", chapter: "end" };

function firstPage(chapter) {
  return flow.find((page) => page.chapter === chapter);
}

export default function Instruction() {
  const pathname = usePathname();
  const router = useRouter();
  const index = flow.findIndex((page) => page.href === pathname);
  const page = flow[index];
  const chapter = chapters.indexOf(page?.chapter);
  const next = page && !page.quiz ? flow[index + 1] || end : null;
  const previous = index > 0 ? flow[index - 1] : null;
  const nextChapter = firstPage(chapters[chapter + 1]);
  const previousChapter = firstPage(chapters[chapter - 1]);

  useEffect(() => {
    if (!page) {
      return;
    }

    let start = null;
    let felt = false;

    function playFor(target) {
      return haptic(target.chapter === page.chapter ? "selection" : "nudge");
    }

    function feel(target) {
      if (target && !felt) {
        felt = playFor(target);
      }
    }

    function go(target) {
      if (target) {
        router.push(target.href);
      }
    }

    function swipeTarget(point, distance = minSwipe) {
      const x = point.clientX - start.clientX;
      const y = point.clientY - start.clientY;

      if (Math.max(Math.abs(x), Math.abs(y)) < distance) {
        return null;
      }

      if (Math.abs(x) > Math.abs(y)) {
        return x < 0 ? nextChapter : previousChapter;
      }
      return y < 0 ? next : previous;
    }

    function onKeyDown(event) {
      const moves = {
        ArrowDown: next,
        ArrowUp: previous,
        ArrowRight: nextChapter,
        ArrowLeft: previousChapter,
      };

      if (!(event.key in moves) || event.altKey || event.ctrlKey || event.metaKey) {
        return;
      }

      if (event.target.closest("input, textarea, select")) {
        return;
      }

      event.preventDefault();
      const target = moves[event.key];
      if (target) {
        playFor(target);
      }
      go(target);
    }

    function onTouchStart(event) {
      start = event.touches.length === 1 ? event.touches[0] : null;
      felt = false;
    }

    function onTouchMove(event) {
      if (start && event.target.closest("[data-haptic-drag]")) {
        feel(swipeTarget(event.touches[0], hapticSwipe));
      }
    }

    function onPointerUp(event) {
      if (start && event.pointerType !== "mouse") {
        feel(swipeTarget(event));
      }
    }

    function onTouchEnd(event) {
      if (!start) {
        return;
      }

      const target = swipeTarget(event.changedTouches[0]);
      feel(target);
      start = null;
      go(target);
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart);
    window.addEventListener("touchmove", onTouchMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("touchend", onTouchEnd);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [page, next, previous, nextChapter, previousChapter, router]);

  if (!next) {
    return null;
  }

  const finished = next === end;
  const newChapter = !finished && next.chapter !== page.chapter;

  return (
    <Link href={next.href} className={`${styles.instruction} ${newChapter ? styles.swipe : ""}`}>
      {finished ? "Scroll for at afslutte" : newChapter ? "Swipe for næste App" : "Scroll for at fortsætte"}
      <span className={styles.arrow} aria-hidden="true">
        {newChapter ? "→" : "↓"}
      </span>
    </Link>
  );
}
