import React, { useState, useEffect } from "react";
import { DndContext } from "@dnd-kit/core";
import { Draggable } from "../Components/item";
import { Board } from "../Components/board";
import Navbar from "../Components/navbar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAdd, faCheckCircle, faTrash } from "@fortawesome/free-solid-svg-icons";

function Todo() {
  const [items, setItems] = useState(
    localStorage.getItem("items")
      ? JSON.parse(localStorage.getItem("items"))
      : []
  );
  const [boards, setBoards] = useState(
    localStorage.getItem("boards")
      ? JSON.parse(localStorage.getItem("boards"))
      : []
  );

  const [boardName, setBoardName] = useState(
    localStorage.getItem("boardName")
      ? JSON.parse(localStorage.getItem("boardName"))
      : []
  );
  const [title, setTitle] = useState("");

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  const addBoard = () => {
    const newBoard = `board${boards.length + 1}`;
    setBoardName([...boardName, title]);
    setBoards([...boards, newBoard]);
    localStorage.setItem("boards", JSON.stringify([...boards, newBoard]));
    localStorage.setItem("boardName", JSON.stringify([...boardName, title]));
  };

  const removeBoard = (index) => {
    const boardId = boards[index];
    const newBoard = boards.filter((_, i) => i !== index);
    const newTitles = boardName.filter((_, i) => i !== index);
    const newItems = items.filter((item) => item.parent !== boardId);
    setBoardName(newTitles);
    setBoards(newBoard);
    setItems(newItems);
    localStorage.setItem("boards", JSON.stringify(newBoard));
    localStorage.setItem("boardName", JSON.stringify(newTitles));
    localStorage.setItem("items", JSON.stringify(newItems));
  };

  const addItem = () => {
    const newItem = {
      id: `item${items.length + 1}`,
      content: `Task ${items.length + 1}`,
      parent: null,
    };
    const updatedItems = [...items, newItem];
    setItems(updatedItems);
  };
  const removeItem = (id) => {
    console.log("Removing", id);
    const updatedItems = items.filter((item) => item.id !== id);
    setItems(updatedItems);
    localStorage.setItem("items", JSON.stringify(updatedItems));
  };

  const handleDragEnd = ({ active, over }) => {
    if (over) {
      const updatedItems = items.map((item) =>
        item.id === active.id ? { ...item, parent: over.id } : item
      );
      setItems(updatedItems);
    }
  };

  return (
    <div className="bg-indigo-200">
      <Navbar />
      <div className="flex pt-24 pb-10 gap-10 px-20 h-screen font-mono">
        <DndContext onDragEnd={handleDragEnd}>
          <div className="bg-white p-10 rounded-lg ">
            <button
              onClick={addItem}
              className="rounded-lg bg-indigo-500 text-white py-2 px-3 mb-2 w-full text-nowrap"
            >
              Create Task
            </button>
            {items
              .filter((item) => !item.parent)
              .map((item) => (
                <Draggable key={item.id} id={item.id}>
                  {item.content}
                </Draggable>
              ))}
          </div>
          <div className="bg-white p-6 rounded-lg w-full">
            <div className="flex justify-left gap-5 items-center mb-2">
              <span>
                <input
                  type="text"
                  placeholder="New board"
                  className=" bg-white text-left border-2 border-gray-300 rounded-lg w-full"
                  onChange={(e) => {
                    setTitle(e.target.value);
                  }}
                />
              </span>
              <span>
                <button
                  onClick={addBoard}
                  className="rounded-lg text-white bg-indigo-500 py-2 px-3"
                >
                  <FontAwesomeIcon icon={faAdd} />
                </button>
              </span>
            </div>
            <div className="flex gap-10 mt-4 overflow-auto flex-wrap">
              {boards.map((board, index) => (
                <div
                  key={index}
                  className="w-1/4 border-2 border-gray-300 rounded-lg"
                >
                  <div className="bg-neutral-200 border-b-2 text-slate-800 text-center align-text-bottom p-2 rounded-t-lg flex text-lg">
                    <div className="w-full"> {boardName[index]}</div>
                    <div className="w-fit h-fit">
                      <FontAwesomeIcon
                        className="hover:text-red-700 cursor-pointer"
                        icon={faTrash}
                        onClick={() => removeBoard(index)}
                      />
                    </div>
                  </div>
                  <div className="bg-white rounded-b-lg">
                    <Board id={board}>
                      {items
                        .filter((item) => item.parent === board)
                        .map((item) => (
                          <div key={item.id} className="flex justify-between  border-b-2 border-neutral-300  ">
                            <Draggable id={item.id}>
                              {item.content}
                            </Draggable>
                            <div className="w-fit h-fit">
                              <button
                                onClick={() => {
                                  removeItem(item.id);
                                }}
                              >
                                <FontAwesomeIcon
                                  icon={faCheckCircle}
                                  className="text-gray-500 hover:text-lime-500"
                                />
                              </button>
                            </div>
                          </div>
                        ))}
                    </Board>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </DndContext>
      </div>
    </div>
  );
}

export default Todo;
