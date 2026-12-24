export type BoardPhoto = {
  id: number;
  src: string;        // public 아래 경로
  alt: string;
  title?: string;     // hover 시 짧은 제목
  date?: string;      // "2025.07" 같은 표시(선택)
  place?: string;     // "KTS 2025" 같은 표시(선택)
};

export const boardPhotos: BoardPhoto[] = [
  // ✅ 예시 (네가 public/board 에 파일 넣고 이름만 맞춰주면 됨)
  // { id: n, src: "/board/board-n.jpg", alt: "Lab activity photo n", title: "n", date: "20nn.n", place: "n" },  
  { id: 1, src: "/board/board-01.jpg", alt: "Lab activity photo 01" },
  { id: 2, src: "/board/board-02.jpg", alt: "Lab activity photo 02" },
  { id: 5, src: "/board/board-05.jpg", alt: "Lab activity photo 05" },
  { id: 6, src: "/board/board-06.jpg", alt: "Lab activity photo 06" },
  { id: 7, src: "/board/board-07.jpg", alt: "Lab activity photo 07" },
  { id: 8, src: "/board/board-08.jpg", alt: "Lab activity photo 08" },
  { id: 9, src: "/board/board-09.jpg", alt: "Lab activity photo 09" },
  { id: 11, src: "/board/board-11.jpg", alt: "Lab activity photo 11" },
  { id: 12, src: "/board/board-12.jpg", alt: "Lab activity photo 12" },
  { id: 15, src: "/board/board-15.jpg", alt: "Lab activity photo 15" },
  { id: 17, src: "/board/board-17.jpg", alt: "Lab activity photo 17" },
  { id: 18, src: "/board/board-18.jpg", alt: "Lab activity photo 18" },
  { id: 21, src: "/board/board-21.jpg", alt: "Lab activity photo 21" },
  { id: 22, src: "/board/board-22.jpg", alt: "Lab activity photo 22" },
  { id: 23, src: "/board/board-23.jpg", alt: "Lab activity photo 23" },
  { id: 25, src: "/board/board-25.jpg", alt: "Lab activity photo 25" },
  { id: 26, src: "/board/board-26.jpg", alt: "Lab activity photo 26" },
  { id: 27, src: "/board/board-27.jpg", alt: "Lab activity photo 27" },
  { id: 28, src: "/board/board-28.jpg", alt: "Lab activity photo 28" },
  { id: 29, src: "/board/board-29.jpg", alt: "Lab activity photo 29" },
  { id: 30, src: "/board/board-30.jpg", alt: "Lab activity photo 30" },
  { id: 31, src: "/board/board-31.jpg", alt: "Lab activity photo 31" },
  { id: 32, src: "/board/board-32.jpg", alt: "Lab activity photo 32" },
  { id: 33, src: "/board/board-33.jpg", alt: "Lab activity photo 33" },
  { id: 34, src: "/board/board-34.jpg", alt: "Lab activity photo 34" },
  { id: 35, src: "/board/board-35.jpg", alt: "Lab activity photo 35" },
  { id: 36, src: "/board/board-36.jpg", alt: "Lab activity photo 36" },
  { id: 37, src: "/board/board-37.jpg", alt: "Lab activity photo 37" },
  { id: 38, src: "/board/board-38.jpg", alt: "Lab activity photo 38" },
  { id: 39, src: "/board/board-39.jpg", alt: "Lab activity photo 39" },
  { id: 40, src: "/board/board-40.jpg", alt: "Lab activity photo 40" },
  { id: 41, src: "/board/board-41.jpg", alt: "Lab activity photo 41" },
  { id: 42, src: "/board/board-42.jpg", alt: "Lab activity photo 42" },
];
