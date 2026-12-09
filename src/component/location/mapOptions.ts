/**
 * 입력 방식에 따른 네이버 지도의 제스처 옵션을 반환합니다.
 *
 * @param {boolean} isTouch 터치 기기 여부
 * @returns 지도 생성 옵션 중 제스처 관련 항목
 */
export const getMapGestureOptions = (isTouch: boolean) => ({
  // 터치 기기에서 한 손가락 밀기는 지도 이동이 아닌 페이지 스크롤에 사용합니다.
  draggable: !isTouch,
  // 두 손가락 확대·축소
  pinchZoom: true,
  // 마우스 휠은 페이지 스크롤에 사용합니다.
  scrollWheel: false,
})
