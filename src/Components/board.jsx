import React from 'react';
import {useDroppable} from '@dnd-kit/core';

export function Board(props) {
  const {isOver, setNodeRef} = useDroppable({
    id: props.id,
  });

  return (
    <div ref={setNodeRef} className={`flex flex-col p-4 bg-amber-100/20 ${isOver ? " opacity-2":" opacity-0.5"}`}>
      {props.children}
    </div>
  );
}
  