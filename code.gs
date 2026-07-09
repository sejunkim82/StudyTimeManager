function doGet() {
  return HtmlService.createTemplateFromFile("index")
    .evaluate()
    .setTitle("우리반 공부시간");
}

// HTML include
function include(filename){
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// 학생명단 가져오기
function getStudents(){

  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("학생명단");

  const values = sheet.getRange(2,1,sheet.getLastRow()-1,3).getValues();

  return values;

}


// 오늘 중복 제출 확인
function checkToday(number){

  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("공부기록");

  const data = sheet.getDataRange().getValues();

  const today = Utilities.formatDate(
      new Date(),
      "Asia/Seoul",
      "yyyy-MM-dd"
  );

  for(let i=1;i<data.length;i++){

    let d = Utilities.formatDate(
      new Date(data[i][0]),
      "Asia/Seoul",
      "yyyy-MM-dd"
    );

    if(d==today && data[i][1]==number){

      return true;

    }

  }

  return false;

}



// 저장
function saveStudy(data){

  if(checkToday(data.number)){

    return "already";

  }

  const sheet = SpreadsheetApp.getActiveSpreadsheet()
    .getSheetByName("공부기록");

  sheet.appendRow([

    new Date(),

    data.number,

    data.name,

    data.korean,

    data.math,

    data.english,

    data.reading,

    data.etc,

    data.total

  ]);

  return "success";

}