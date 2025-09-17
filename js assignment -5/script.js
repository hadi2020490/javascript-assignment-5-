// chap 23

let text = "I love learning JavaScript";
  alert(text.indexOf("love"));
  alert(text.indexOf("JavaScript"));
  alert(text.includes("learning"));

//   chap 24

let word = "JavaScript";
  alert(word.charAt(0));
  alert(word.charAt(4));
  alert(word.charAt(word.length - 1));

//   chap 25

let Text = "I like apples";
  alert(text.replace("apples", "mangoes"));
  alert(text.replace(/i/g, "I"));

//   chap 26

let num = 7.56;
  alert(Math.round(num));
  alert(Math.floor(num));
  alert(Math.ceil(num));

//   chap 27

alert(Math.random());
  alert(Math.floor(Math.random() * 10) + 1);

//   chap 28

 let str1 = "42";
  let str2 = "3.14";

  alert(parseInt(str1));
  alert(parseFloat(str2));

//   chap 29 

let str = "100";
  let Num = 50;

  let convertedNum = Number(str);
  let convertedStr = num.toString();

  alert(convertedNum + 20);
  alert(convertedStr + " is a number");

//   chap 30

  let number = 3.1415926535;
  alert(num.toFixed(2));
  alert(num.toFixed(4));
