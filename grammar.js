/* Part 5 – Kiến thức ngữ pháp, bài tập mẫu và câu luyện tập (tự soạn theo dạng đề TOEIC, không phải đề thi thật).
   Cấu trúc mỗi chủ đề:
   - id, kind ('grammar' | 'part5'), title, qtype (nhãn dạng câu dùng cho trang Phân tích), intro
   - sec: [{h: tiêu đề, d: mô tả, r: [quy tắc], ex: [[câu tiếng Anh, nghĩa]]}]
   - tips: mẹo làm bài
   - samples: bài tập mẫu [câu, [đáp án], chỉ số đúng, giải thích]
   - qs: câu luyện tập [câu, [đáp án – đáp án ĐÚNG đặt đầu, app tự xáo], giải thích] */
const GRAMMAR_TOPICS = [
{id:"conditional", kind:"grammar", title:"Câu điều kiện", qtype:"câu điều kiện",
 intro:"Câu điều kiện gồm mệnh đề 'If' (điều kiện) và mệnh đề chính (kết quả). Trong Part 5, đề thường cho sẵn một vế và hỏi dạng động từ của vế còn lại, hoặc hỏi từ nối điều kiện (unless, provided that...) và đảo ngữ (Should, Had, Were).",
 sec:[
  {h:"Loại 0 – sự thật, quy luật", r:["If + hiện tại đơn, hiện tại đơn"], ex:[["If you press this button, the machine stops.","Nếu bấm nút này, máy sẽ dừng."]]},
  {h:"Loại 1 – có thể xảy ra ở hiện tại/tương lai", r:["If + hiện tại đơn, will/can/may + V","Mệnh đề chính có thể là câu mệnh lệnh: If + hiện tại đơn, (please) + V"], ex:[["If the order arrives today, we will ship it tomorrow.","Nếu hàng đến hôm nay, mai chúng tôi sẽ gửi đi."],["If you have any questions, please contact us.","Nếu có câu hỏi, vui lòng liên hệ chúng tôi."]]},
  {h:"Loại 2 – không có thật ở hiện tại", r:["If + quá khứ đơn, would/could + V","Với 'to be', dùng 'were' cho mọi ngôi"], ex:[["If we had more staff, we could open on Sundays.","Nếu có thêm nhân viên, chúng tôi có thể mở cửa Chủ nhật."]]},
  {h:"Loại 3 – không có thật trong quá khứ", r:["If + had + V3, would/could have + V3"], ex:[["If we had booked earlier, we would have gotten a discount.","Nếu đặt sớm hơn, chúng tôi đã được giảm giá."]]},
  {h:"Đảo ngữ (bỏ 'If')", d:"Rất hay gặp trong Part 5 vì nhìn không giống câu điều kiện.", r:["Loại 1: Should + S + V, ... (Should you need help, ...)","Loại 2: Were + S + to V / Were + S + adj/N, ...","Loại 3: Had + S + V3, S + would have + V3"], ex:[["Should you have any questions, please call Ms. Lee.","Nếu có câu hỏi, xin gọi cho cô Lee."],["Had we known about the delay, we would have rescheduled.","Nếu biết trước việc trì hoãn, chúng tôi đã dời lịch."]]},
  {h:"Từ nối điều kiện khác", r:["unless = if ... not (trừ khi)","provided (that) / providing / as long as / on condition that = miễn là","in case = phòng khi","otherwise = nếu không thì (trạng từ, thường đứng sau dấu chấm phẩy hoặc dấu chấm)"], ex:[["You cannot enter unless you have a pass.","Bạn không thể vào trừ khi có thẻ."],["Take an umbrella in case it rains.","Mang ô phòng khi trời mưa."]]}
 ],
 tips:["Thấy 'will/can + V' ở mệnh đề chính → vế If dùng hiện tại đơn, không dùng 'will'.","Thấy 'would have + V3' → vế If dùng 'had + V3' hoặc đảo 'Had + S + V3'.","Câu bắt đầu bằng chỗ trống + S + V nguyên mẫu, sau đó là mệnh lệnh 'please...' → thường đáp án là 'Should'."],
 samples:[
  ["If the shipment ___ by Monday, we will contact the supplier.",["will not arrive","does not arrive","did not arrive","had not arrived"],1,"Mệnh đề chính có 'will contact' → câu điều kiện loại 1. Vế If dùng hiện tại đơn: 'does not arrive'. Không dùng 'will' trong vế If."],
  ["Had the manager ___ the error earlier, the client would not have complained.",["notice","notices","noticed","noticing"],2,"Mệnh đề chính 'would not have complained' → loại 3. Đảo ngữ loại 3: Had + S + V3 → 'noticed'."],
  ["___ you need further assistance, please call our help desk.",["Should","Would","Had","Were"],0,"Đảo ngữ loại 1: Should + S + V nguyên mẫu, mệnh đề sau là câu mệnh lệnh. 'Had' cần V3, 'Were' cần 'to V' hoặc tính từ/danh từ."]
 ],
 qs:[
  ["If Mr. Tanaka ___ available tomorrow, he will lead the training session.",["is","will be","were","has been"],"Loại 1 (mệnh đề chính có 'will lead') → vế If dùng hiện tại đơn 'is'."],
  ["If we had hired more staff last month, we ___ the deadline.",["would have met","would meet","will meet","had met"],"Vế If 'had hired' → loại 3 → mệnh đề chính 'would have + V3'."],
  ["If I ___ in your position, I would accept the job offer.",["were","am","have been","will be"],"Loại 2 (mệnh đề chính 'would accept'). Với 'to be', dùng 'were' cho mọi ngôi."],
  ["The order will be shipped today ___ payment is received by noon.",["provided that","unless","despite","so that"],"'Provided that' = miễn là, hợp nghĩa. 'Unless' làm câu ngược nghĩa, 'despite' cần danh từ, 'so that' chỉ mục đích."],
  ["Visitors cannot enter the laboratory ___ they have a security pass.",["unless","if","whether","because"],"'Unless' = trừ khi: không thể vào trừ khi có thẻ. 'If' làm câu vô lý (có thẻ thì không được vào)."],
  ["___ the weather been better, the outdoor event would have attracted more people.",["Had","If","Were","Should"],"Đảo ngữ loại 3: Had + S + been... Với 'If' phải viết 'If the weather had been'."],
  ["Please keep your receipt ___ you need to return the item.",["in case","unless","so","although"],"'In case' = phòng khi: giữ hóa đơn phòng khi cần trả hàng."],
  ["If the printer ___ down again, contact the IT department immediately.",["breaks","will break","broke","breaking"],"Mệnh đề chính là mệnh lệnh 'contact...' → loại 1, vế If dùng hiện tại đơn 'breaks'."],
  ["We must submit the proposal today; ___, we will lose the contract.",["otherwise","therefore","moreover","instead"],"'Otherwise' = nếu không thì. Đứng sau dấu chấm phẩy và có dấu phẩy theo sau."],
  ["___ any questions arise during the meeting, Ms. Park will answer them.",["Should","Had","Were","Did"],"Đảo ngữ loại 1: Should + S + V nguyên mẫu ('arise'), mệnh đề chính 'will answer'."]
 ]},

{id:"comparison", kind:"grammar", title:"Cấu trúc so sánh", qtype:"so sánh",
 intro:"Part 5 hay hỏi dạng đúng của tính từ/trạng từ (nguyên mẫu, so sánh hơn, so sánh nhất) và các từ nhấn mạnh đi kèm. Hãy tìm dấu hiệu: 'than', 'as ... as', 'the ... of/in', 'the + so sánh hơn, the + so sánh hơn'.",
 sec:[
  {h:"So sánh bằng", r:["as + adj/adv (nguyên mẫu) + as","not as/so + adj + as (không bằng)","the same + N + as","twice / three times + as + adj + as"], ex:[["The new office is twice as large as the old one.","Văn phòng mới rộng gấp đôi văn phòng cũ."]]},
  {h:"So sánh hơn", r:["Tính từ ngắn: adj-er + than (cheaper, larger)","Tính từ dài: more/less + adj + than (more expensive)","Nhấn mạnh: much / far / even / still / a lot / significantly / considerably + so sánh hơn","KHÔNG dùng 'very' trước so sánh hơn"], ex:[["Costs are much lower than last year.","Chi phí thấp hơn nhiều so với năm ngoái."]]},
  {h:"So sánh nhất", r:["the + adj-est / the most + adj","Thường đi với: of/in/among + nhóm, hoặc mệnh đề 'that ... ever'","Nhấn mạnh: by far / easily + the + so sánh nhất"], ex:[["This is by far the most popular model in our store.","Đây là mẫu được ưa chuộng nhất cửa hàng, hơn hẳn các mẫu khác."]]},
  {h:"So sánh kép và cấu trúc đặc biệt", r:["The + so sánh hơn ..., the + so sánh hơn ... (càng ... càng)","as + adj/adv + as possible (càng ... càng tốt)","superior/inferior/prior/senior/junior + to (không dùng 'than')","prefer A to B"], ex:[["The earlier you register, the lower the fee.","Đăng ký càng sớm, phí càng thấp."]]},
  {h:"Bất quy tắc cần nhớ", r:["good/well → better → best","bad/badly → worse → worst","many/much → more → most","little → less → least","far → farther/further → farthest/furthest"]}
 ],
 tips:["Thấy 'than' → chọn so sánh hơn. Thấy 'as ___ as' → chọn dạng nguyên mẫu.","Thấy 'the' + chỗ trống + 'of the three/in the company' → so sánh nhất.","Chỗ trống đứng trước 'more/-er' → chọn much/far/even/significantly, không chọn 'very'."],
 samples:[
  ["This year's sales figures are ___ higher than last year's.",["very","more","significantly","most"],2,"Trước so sánh hơn 'higher' dùng từ nhấn mạnh như 'significantly/much/far'. 'Very' không đi với so sánh hơn, 'more higher' sai vì lặp so sánh."],
  ["The X200 is ___ efficient of all the printers we tested.",["more","the most","most","the more"],1,"'of all the printers' là dấu hiệu so sánh nhất → 'the most efficient'."],
  ["The ___ you prepare, the more confident you will feel.",["most","much","more","many"],2,"Cấu trúc 'The + so sánh hơn ..., the + so sánh hơn ...' (càng... càng)."]
 ],
 qs:[
  ["Our new office is twice as ___ as the old one.",["large","larger","largest","largely"],"'twice as + adj nguyên mẫu + as' → 'large'."],
  ["Of the three proposals, Mr. Chen's was the ___ detailed.",["most","more","much","very"],"'Of the three' + 'the' → so sánh nhất 'the most detailed'."],
  ["The renovation took ___ longer than expected.",["much","very","so","too"],"Nhấn mạnh so sánh hơn 'longer' bằng 'much'."],
  ["Please reply to this e-mail as ___ as possible.",["soon","sooner","soonest","more soon"],"'as + nguyên mẫu + as possible' → 'as soon as possible'."],
  ["The quality of this fabric is superior ___ that of cheaper brands.",["to","than","from","with"],"'superior to' (không dùng 'than')."],
  ["Delivery costs are ___ than they were two years ago.",["lower","low","lowest","the lowest"],"Có 'than' → so sánh hơn 'lower'."],
  ["Online sales grew ___ than in-store sales last quarter.",["faster","fast","fastest","more fastly"],"Trạng từ 'fast' có so sánh hơn 'faster'. Không có dạng 'fastly'."],
  ["The second edition is not as ___ as the first one.",["popular","more popular","most popular","popularity"],"'not as + adj nguyên mẫu + as'."],
  ["The longer the meeting lasts, the ___ productive it becomes.",["less","least","little","fewer"],"Cấu trúc càng... càng: 'the less productive'. 'Fewer' dùng cho danh từ đếm được."],
  ["Ms. Rivera is ___ the most experienced member of the team.",["by far","very","much more","so"],"Nhấn mạnh so sánh nhất bằng 'by far'."]
 ]},

{id:"pronoun", kind:"grammar", title:"Đại từ", qtype:"đại từ",
 intro:"Câu hỏi đại từ cho 4 dạng của cùng một ngôi (he/him/his/himself) hoặc các đại từ quan hệ, bất định. Chỉ cần xác định vị trí chỗ trống là chọn được rất nhanh.",
 sec:[
  {h:"Bảng 5 dạng đại từ", r:["Chủ ngữ: I, you, he, she, it, we, they – đứng trước động từ","Tân ngữ: me, you, him, her, it, us, them – sau động từ hoặc giới từ","Tính từ sở hữu: my, your, his, her, its, our, their – luôn đứng trước danh từ","Đại từ sở hữu: mine, yours, his, hers, ours, theirs – thay cho 'tính từ sở hữu + danh từ', đứng một mình","Phản thân: myself, yourself, himself, herself, itself, ourselves, yourselves, themselves"]},
  {h:"Khi nào dùng đại từ phản thân", r:["Chủ ngữ và tân ngữ là một người: She introduced herself.","Nhấn mạnh: The CEO herself answered the call.","by + oneself = tự mình, một mình: He fixed it by himself.","Câu đã đủ thành phần (S + V + O) mà còn chỗ trống ở cuối → thường là phản thân để nhấn mạnh"]},
  {h:"Đại từ quan hệ", r:["who: thay cho người, làm chủ ngữ (who + V)","whom: thay cho người, làm tân ngữ (whom + S + V)","whose + N: sở hữu (whose résumé, whose office)","which: thay cho vật; that: người hoặc vật (không dùng sau dấu phẩy, không dùng sau giới từ)","what = the thing that (không có danh từ đứng trước)"], ex:[["The engineer who designed the bridge won an award.","Kỹ sư thiết kế cây cầu đã đoạt giải."],["Customers whose orders were delayed will receive a refund.","Khách có đơn hàng bị trễ sẽ được hoàn tiền."]]},
  {h:"Đại từ bất định", r:["another + N số ít (một cái khác); other + N số nhiều; others (= other + N)","the other: cái còn lại (trong 2); the others: những cái còn lại","each other / one another: lẫn nhau","those who + V số nhiều: những người mà","anyone, someone, everyone + V số ít"]}
 ],
 tips:["Chỗ trống đứng trước danh từ → tính từ sở hữu (his, their...).","Chỗ trống đứng sau động từ/giới từ và không có danh từ theo sau → tân ngữ, đại từ sở hữu hoặc phản thân.","Chỗ trống + danh từ + động từ (... ___ résumé is ...) → 'whose'."],
 samples:[
  ["Ms. Kim asked ___ assistant to prepare the presentation slides.",["she","hers","her","herself"],2,"Chỗ trống đứng trước danh từ 'assistant' → tính từ sở hữu 'her'."],
  ["The employees organized the year-end party by ___.",["them","their","theirs","themselves"],3,"'by + đại từ phản thân' = tự làm lấy → 'by themselves'."],
  ["Applicants ___ résumés are selected will be contacted by phone.",["who","whose","whom","which"],1,"Sau chỗ trống là danh từ 'résumés' chỉ sở hữu (hồ sơ của ứng viên) → 'whose'."]
 ],
 qs:[
  ["Mr. Davis will present ___ findings at the conference.",["his","him","he","himself"],"Trước danh từ 'findings' → tính từ sở hữu 'his'."],
  ["The final decision is ___, not the committee's.",["yours","your","you","yourself"],"Đứng một mình thay cho 'your decision' → đại từ sở hữu 'yours'."],
  ["Please send the documents to Ms. Lopez or ___.",["me","I","my","mine"],"Sau giới từ 'to' → tân ngữ 'me'."],
  ["The CEO ___ will announce the merger at the press conference.",["herself","her","hers","she"],"Câu đã có chủ ngữ 'The CEO'. Phản thân đứng ngay sau để nhấn mạnh: 'The CEO herself'."],
  ["___ who wish to attend the workshop should register by Friday.",["Those","Them","These","They"],"'Those who + V' = những người mà."],
  ["The technician ___ repaired the copier works for an outside firm.",["who","whom","whose","which"],"Thay cho người, làm chủ ngữ của 'repaired' → 'who'."],
  ["The two departments help ___ during busy periods.",["each other","themselves","other","another"],"'help each other' = giúp lẫn nhau."],
  ["If you cannot attend, please ask ___ colleague to take notes.",["another","other","others","the others"],"'another + danh từ số ít' (colleague)."],
  ["Mr. Ito assembled the shelves ___ without reading the instructions.",["himself","him","his","he"],"Câu đủ thành phần (S + V + O). Phản thân 'himself' nhấn mạnh tự làm."],
  ["One of the printers is broken, but ___ are working normally.",["the others","the other","another","other"],"Những cái còn lại (số nhiều, động từ 'are') → 'the others'."]
 ]},

{id:"noun", kind:"grammar", title:"Danh từ", qtype:"danh từ",
 intro:"Danh từ làm chủ ngữ, tân ngữ hoặc đứng sau giới từ. Part 5 kiểm tra vị trí danh từ, hậu tố, phân biệt danh từ chỉ người và chỉ vật, đếm được và không đếm được.",
 sec:[
  {h:"Vị trí của danh từ", r:["Sau mạo từ (a/an/the) và từ hạn định (this, each, some...)","Sau tính từ sở hữu (my, its, their...) và sở hữu cách ('s)","Sau tính từ: a successful launch","Sau giới từ: for approval, in addition to","Làm chủ ngữ đầu câu hoặc tân ngữ sau động từ"]},
  {h:"Hậu tố danh từ thường gặp", r:["-tion/-sion: information, decision","-ment: development, agreement","-ance/-ence: maintenance, preference","-ity: ability, reliability","-ness: effectiveness, awareness","-al: approval, arrival, proposal, renewal (dễ nhầm với tính từ)","Chỉ người: -er/-or (manager, supervisor), -ant/-ent (applicant, resident), -ee (employee, trainee), -ist (specialist)"]},
  {h:"Người hay vật?", d:"Đề thường cho cả hai, cần đọc nghĩa.", r:["applicant (người nộp đơn) / application (đơn)","participant / participation","attendee / attendance","supervisor / supervision","Danh từ đếm được số ít cần mạo từ: an applicant, the supervisor"]},
  {h:"Không đếm được (không thêm -s, không dùng 'a')", r:["information, equipment, furniture, advice, feedback, luggage/baggage, merchandise, machinery, research, assistance, access","Lượng từ: much / a large amount of / a great deal of + N không đếm được","many / a number of / several / a few + N số nhiều","each / every / another + N số ít"]},
  {h:"Danh từ ghép", r:["Danh từ đứng trước bổ nghĩa cho danh từ sau: safety regulations, customer satisfaction, sales figures, job openings, expiration date"]}
 ],
 tips:["Chỗ trống giữa 'the/a/tính từ sở hữu' và giới từ (the ___ of) → danh từ.","Có 'a/an/each' → danh từ số ít; không có mạo từ mà là danh từ đếm được → thường dạng số nhiều.","Đọc nghĩa để chọn người hay vật: 'All ___ must submit' → người."],
 samples:[
  ["All ___ must submit a portfolio along with their application.",["apply","applying","applications","applicants"],3,"Chủ ngữ của 'must submit a portfolio' phải là người → 'applicants'. 'Applications' là vật, không thể tự nộp."],
  ["Customer ___ is our top priority.",["satisfy","satisfaction","satisfied","satisfactory"],1,"Danh từ ghép 'customer satisfaction' làm chủ ngữ của 'is'."],
  ["Please read the safety ___ carefully before using the machine.",["instruct","instructive","instructions","instructed"],2,"Sau 'the safety' cần danh từ làm tân ngữ của 'read' → 'instructions'."]
 ],
 qs:[
  ["The ___ of the new branch has been postponed until May.",["opening","open","opened","opens"],"Sau 'The' và trước 'of' cần danh từ → 'opening'."],
  ["We need more ___ before making a final decision.",["information","informations","inform","informative"],"'Information' không đếm được, không thêm -s."],
  ["The hotel offers a wide ___ of services.",["variety","various","vary","variously"],"'a wide variety of' = nhiều loại. Sau tính từ 'wide' cần danh từ."],
  ["Mr. Patel's ___ to the project was greatly appreciated.",["contribution","contribute","contributed","contributive"],"Sau sở hữu cách 'Mr. Patel's' cần danh từ."],
  ["Each ___ will receive a certificate of completion.",["participant","participants","participate","participation"],"'Each + danh từ số ít', chỉ người (nhận chứng chỉ) → 'participant'."],
  ["The new ___ was installed in the factory last week.",["equipment","equipments","equip","equipped"],"'Equipment' không đếm được, động từ 'was' số ít."],
  ["Ms. Chen received ___ for her outstanding sales performance.",["recognition","recognize","recognizable","recognized"],"Tân ngữ của 'received' → danh từ 'recognition' (sự ghi nhận)."],
  ["A large ___ of customers responded to the survey.",["number","amount","deal","much"],"'a large number of + danh từ đếm được số nhiều' (customers). 'Amount' dùng cho không đếm được."],
  ["The board gave its ___ for the budget increase.",["approval","approve","approved","approving"],"Sau 'its' cần danh từ. 'Approval' có đuôi -al nhưng là danh từ."],
  ["Please direct all ___ about billing to the accounting department.",["inquiries","inquire","inquired","inquiring"],"Sau 'all' cần danh từ số nhiều → 'inquiries'."]
 ]},

{id:"bare-inf", kind:"grammar", title:"Động từ nguyên mẫu", qtype:"động từ nguyên mẫu",
 intro:"Động từ nguyên mẫu không 'to' (bare infinitive) xuất hiện sau động từ khuyết thiếu, động từ sai khiến và trong câu giả định. Câu giả định là điểm 'bẫy' nổi tiếng của Part 5.",
 sec:[
  {h:"Sau động từ khuyết thiếu", r:["can, could, will, would, shall, should, may, might, must + V","had better / would rather + V","do / does / did + V (phủ định, nghi vấn, nhấn mạnh)"], ex:[["You had better book early.","Bạn nên đặt sớm."]]},
  {h:"Động từ sai khiến và tri giác", r:["make / let / have + O + V (make him wait, let users share, have the assistant call)","help + O + (to) V – cả hai đều đúng","see / hear / watch / notice + O + V (thấy toàn bộ hành động) hoặc V-ing (đang diễn ra)","Lưu ý: get + O + to V; have + vật + V3 (bị động)"], ex:[["The manager had her assistant confirm the booking.","Quản lý nhờ trợ lý xác nhận đặt chỗ."]]},
  {h:"Câu giả định (subjunctive)", d:"Dù chủ ngữ số ít hay thì quá khứ, động từ vẫn ở dạng nguyên mẫu.", r:["suggest / recommend / request / require / insist / ask / demand / propose / advise + that + S + (should) + V","It is essential / important / necessary / imperative / vital + that + S + V","Bị động: that + S + be + V3"], ex:[["The director insisted that the report be finished today.","Giám đốc yêu cầu báo cáo phải xong hôm nay."],["It is important that every employee attend the meeting.","Điều quan trọng là mọi nhân viên đều dự họp."]]}
 ],
 tips:["Thấy 'recommend/insist/request ... that' hoặc 'It is essential that' → chọn V nguyên mẫu (be + V3 nếu bị động), không chọn 'is/was/-s'.","Thấy 'make/let/have + người' → V nguyên mẫu.","Sau 'did/does/do' luôn là V nguyên mẫu."],
 samples:[
  ["The manager had her assistant ___ the hotel reservations.",["to confirm","confirm","confirmed","confirming"],1,"'have + người + V nguyên mẫu' (nhờ ai làm gì) → 'confirm'."],
  ["The committee recommended that the policy ___ revised.",["is","was","be","being"],2,"Câu giả định sau 'recommend that': S + (should) + V nguyên mẫu. Bị động → 'be revised'."],
  ["Employees must ___ their timesheets every Friday.",["submitting","to submit","submitted","submit"],3,"Sau động từ khuyết thiếu 'must' dùng V nguyên mẫu."]
 ],
 qs:[
  ["You had better ___ your reservation before the holiday season.",["make","to make","making","made"],"'had better + V nguyên mẫu'."],
  ["The new software lets users ___ files securely.",["share","to share","sharing","shared"],"'let + O + V nguyên mẫu'."],
  ["It is essential that every visitor ___ in at the front desk.",["sign","signs","signed","signing"],"'It is essential that + S + V nguyên mẫu' (giả định) → 'sign', không chia 'signs'."],
  ["Ms. Ahmed would rather ___ by train than by plane.",["travel","to travel","traveling","traveled"],"'would rather + V nguyên mẫu'."],
  ["The director insisted that the meeting ___ on time.",["start","starts","started","will start"],"Giả định sau 'insist that' → V nguyên mẫu, dù 'insisted' ở quá khứ."],
  ["The supervisor made the team ___ the inventory again.",["check","to check","checking","checked"],"'make + O + V nguyên mẫu' (bắt ai làm gì)."],
  ["We did ___ the invoice, but it has not been processed yet.",["send","sent","sending","to send"],"'did' dùng để nhấn mạnh, theo sau là V nguyên mẫu."],
  ["Mr. Wong requested that his order ___ to his office address.",["be delivered","is delivered","delivered","was delivered"],"Giả định bị động sau 'request that' → 'be + V3'."],
  ["The consultant helped us ___ our marketing costs.",["reduce","reducing","reduced","reduction"],"'help + O + (to) V' → 'reduce'."],
  ["Guests may ___ the fitness center free of charge.",["use","using","to use","used"],"Sau 'may' dùng V nguyên mẫu."]
 ]},

{id:"to-inf", kind:"grammar", title:"Động từ nguyên mẫu có to", qtype:"to V",
 intro:"'To + V' đứng sau một số động từ, tính từ, danh từ nhất định và dùng để chỉ mục đích. Cần phân biệt với 'to' là giới từ (theo sau là V-ing hoặc danh từ).",
 sec:[
  {h:"Động từ + to V", r:["want, plan, decide, agree, hope, expect, offer, refuse, fail, manage, afford, intend, promise, aim, seem, tend, hesitate, strive, wish"]},
  {h:"Động từ + tân ngữ + to V", r:["ask, advise, encourage, allow, permit, require, remind, invite, expect, enable, urge, instruct, persuade + O + to V","Bị động: be required / asked / expected / encouraged / advised + to V"], ex:[["We encourage all staff to attend.","Chúng tôi khuyến khích mọi nhân viên tham dự."]]},
  {h:"Tính từ / danh từ + to V", r:["be able / likely / eager / willing / pleased / sure / reluctant / ready / hesitant + to V","the ability / plan / effort / decision / right / opportunity / chance / way + to V","It is + adj + (for sb) + to V; too + adj + to V; adj + enough + to V"]},
  {h:"To V chỉ mục đích", r:["to V / in order to V / so as to V = để","Đầu câu: In order to improve service, ..."]},
  {h:"Bẫy: 'to' là giới từ → V-ing", r:["look forward to, be committed to, be dedicated to, be devoted to, be used to, be accustomed to, object to, contribute to, in addition to, with a view to + V-ing"], ex:[["We look forward to hearing from you.","Chúng tôi mong nhận được phản hồi của bạn."]]},
  {h:"Động từ đổi nghĩa", r:["remember / forget + to V: nhớ/quên phải làm (chưa làm)","remember / forget + V-ing: nhớ/quên đã làm","stop + to V: dừng lại để làm; stop + V-ing: ngừng làm","try + to V: cố gắng; try + V-ing: thử"]}
 ],
 tips:["Học thuộc theo cụm (plan to, afford to, eager to, the ability to) – Part 5 chủ yếu kiểm tra cụm.","Chỗ trống đầu câu, sau đó là V nguyên mẫu + dấu phẩy + mệnh đề → 'In order to' / 'To'.","Gặp 'to' sau committed/look forward/dedicated → chọn V-ing."],
 samples:[
  ["The company plans ___ a new branch in Da Nang next year.",["opening","to open","open","opened"],1,"'plan + to V' → 'to open'."],
  ["We look forward to ___ with you again.",["work","to work","working","worked"],2,"'look forward to' có 'to' là giới từ → V-ing."],
  ["___ improve customer service, the bank hired ten new staff members.",["So that","Because of","In order to","In spite of"],2,"Chỉ mục đích, theo sau là V nguyên mẫu 'improve' → 'In order to'. 'So that' cần mệnh đề, 'because of/in spite of' cần danh từ."]
 ],
 qs:[
  ["The manager encouraged all employees ___ the training course.",["to attend","attend","attending","attended"],"'encourage + O + to V'."],
  ["Mr. Lee could not afford ___ another delay.",["to accept","accepting","accept","accepted"],"'afford + to V'."],
  ["Ms. Nguyen is eager ___ her new role.",["to begin","beginning","begin","began"],"'be eager + to V'."],
  ["The new system enables staff ___ data more quickly.",["to process","process","processing","processed"],"'enable + O + to V'."],
  ["We are committed to ___ high-quality products.",["providing","provide","provided","provides"],"'be committed to' – 'to' là giới từ → V-ing."],
  ["The room is too small ___ fifty people.",["to hold","holding","holds","held"],"'too + adj + to V'."],
  ["The board made the decision ___ the project.",["to suspend","suspending","suspend","suspended"],"'the decision + to V'."],
  ["Please remember ___ off the lights when you leave.",["to turn","turning","turn","turned"],"Nhớ phải làm (việc chưa làm) → 'remember to V'."],
  ["The firm failed ___ the deadline.",["to meet","meeting","meet","met"],"'fail + to V'."],
  ["The company is likely ___ its prices next month.",["to raise","raising","raise","raised"],"'be likely + to V'."]
 ]},

{id:"preposition", kind:"grammar", title:"Giới từ", qtype:"giới từ",
 intro:"Giới từ đứng trước danh từ, cụm danh từ hoặc V-ing. Part 5 hỏi giới từ thời gian, nơi chốn, giới từ dạng cụm, và cặp động từ/tính từ đi với giới từ cố định.",
 sec:[
  {h:"Thời gian", r:["at + giờ (at 9 a.m.); on + ngày/thứ (on March 15, on Monday); in + tháng/năm/buổi (in May, in 2025)","by + mốc: trước hoặc đúng hạn (hạn chót) – until: kéo dài liên tục đến mốc","for + khoảng thời gian; since + mốc (hiện tại hoàn thành)","during + danh từ (during the meeting) – while + mệnh đề","within + khoảng thời gian (trong vòng); prior to = before; throughout = suốt"], ex:[["Submit the form by Friday.","Nộp đơn chậm nhất thứ Sáu."],["The store is open until 9 p.m.","Cửa hàng mở đến 9 giờ tối."]]},
  {h:"Nơi chốn", r:["at + điểm cụ thể (at the front desk); on + bề mặt, tầng (on the third floor); in + không gian (in the lobby)","between (giữa 2) / among (giữa nhiều)","across (băng qua), along (dọc theo), through (xuyên qua), throughout (khắp)","next to / beside, opposite / across from, near"]},
  {h:"Giới từ dạng cụm", r:["despite / in spite of + N (mặc dù) ↔ although + mệnh đề","because of / due to / owing to + N ↔ because + mệnh đề","according to, in addition to, instead of, regardless of, on behalf of, in charge of","as of + ngày (kể từ), ahead of (trước), along with, in response to, in accordance with","under the new policy / under construction / under warranty"]},
  {h:"Động từ / tính từ + giới từ cố định", r:["responsible for, apply for, account for, qualified for, eligible for","interested in, involved in, participate in, result in, specialize in","familiar with, comply with, deal with, satisfied with","depend on / rely on, focus on, comment on","consist of, aware of, capable of, in charge of"]}
 ],
 tips:["Đáp án có cả giới từ và liên từ (despite/although, during/while) → nhìn phía sau: danh từ → giới từ; mệnh đề (S + V) → liên từ.","Hạn chót (submit, complete, return) → 'by'; trạng thái kéo dài (open, stay, remain) → 'until'.","Học giới từ theo cụm với động từ/tính từ đi trước."],
 samples:[
  ["The store will be closed ___ the holiday weekend.",["while","during","since","among"],1,"Sau chỗ trống là danh từ 'the holiday weekend' → giới từ 'during'. 'While' cần mệnh đề."],
  ["All reports must be submitted ___ Friday at 5 p.m.",["until","since","by","within"],2,"Hạn chót nộp báo cáo → 'by + mốc thời gian'."],
  ["___ the bad weather, the flight departed on time.",["Although","Despite","Because of","Even though"],1,"Sau chỗ trống là cụm danh từ, nghĩa nhượng bộ (thời tiết xấu nhưng vẫn đúng giờ) → 'Despite'."]
 ],
 qs:[
  ["The seminar will be held ___ March 15.",["on","in","at","by"],"Ngày cụ thể dùng 'on'."],
  ["Mr. Kato has worked for the company ___ 2015.",["since","for","from","during"],"Hiện tại hoàn thành + mốc thời gian → 'since'."],
  ["The museum is located ___ the bank and the post office.",["between","among","through","along"],"'between A and B'."],
  ["The flight was canceled ___ a mechanical problem.",["due to","because","although","so that"],"Sau chỗ trống là cụm danh từ, chỉ nguyên nhân → 'due to'."],
  ["Ms. Silva will speak ___ behalf of the director.",["on","in","at","for"],"Cụm cố định 'on behalf of' = thay mặt."],
  ["The package should arrive ___ three business days.",["within","during","since","among"],"'within + khoảng thời gian' = trong vòng."],
  ["Employees are responsible ___ keeping their work areas clean.",["for","of","to","with"],"'be responsible for + V-ing'."],
  ["___ the new policy, staff may work from home twice a week.",["Under","Above","Beneath","Over"],"'Under the new policy' = theo chính sách mới."],
  ["The office will remain open ___ 8 p.m. tonight.",["until","by","since","within"],"Trạng thái kéo dài liên tục ('remain open') đến mốc → 'until'."],
  ["___ attending the conference, Mr. Rossi met with several clients.",["In addition to","Moreover","Furthermore","Also"],"Sau chỗ trống là V-ing → cần giới từ: 'In addition to'. Các lựa chọn còn lại là trạng từ."]
 ]},

{id:"conjunction", kind:"grammar", title:"Liên từ", qtype:"liên từ",
 intro:"Liên từ nối hai mệnh đề hoặc hai thành phần cùng loại. Part 5 kiểm tra: liên từ tương quan (both...and), liên từ phụ thuộc theo nghĩa, và phân biệt liên từ với giới từ, trạng từ liên kết.",
 sec:[
  {h:"Liên từ kết hợp", r:["and, but, or, so, yet, for, nor – nối hai thành phần ngang hàng"]},
  {h:"Liên từ tương quan (đi theo cặp)", r:["both A and B (động từ số nhiều)","either A or B / neither A nor B (động từ chia theo B)","not only A but (also) B","whether A or B / whether or not"], ex:[["Neither the manager nor the employees were informed.","Cả quản lý và nhân viên đều không được thông báo."]]},
  {h:"Liên từ phụ thuộc (+ mệnh đề)", r:["Thời gian: when, while, before, after, until, once, as soon as, since, by the time","Nguyên nhân: because, since, as, now that","Nhượng bộ/đối lập: although, even though, though, whereas, while","Điều kiện: if, unless, as long as, provided that","Mục đích: so that, in order that (+ S + can/will)"]},
  {h:"Liên từ ↔ giới từ ↔ trạng từ liên kết", d:"Cùng nghĩa nhưng khác vị trí – đây là dạng câu hỏi phổ biến nhất.", r:["Nhượng bộ: although (+ mệnh đề) / despite (+ N) / however, nevertheless (trạng từ)","Nguyên nhân: because (+ mệnh đề) / because of (+ N) / therefore, consequently (trạng từ – chỉ kết quả)","Thời gian: while (+ mệnh đề) / during (+ N) / meanwhile (trạng từ)","Trạng từ liên kết đứng đầu câu hoặc sau dấu chấm phẩy, theo sau là dấu phẩy: ...; however, ..."]}
 ],
 tips:["Bước 1: nhìn sau chỗ trống là mệnh đề hay danh từ. Bước 2: chọn theo nghĩa (nguyên nhân, nhượng bộ, thời gian...).","Có 'both/either/neither/not only' trong câu → tìm vế còn lại của cặp.","Chỗ trống giữa '; ___ ,' → trạng từ liên kết (however, therefore)."],
 samples:[
  ["___ the price increased, sales remained strong.",["Despite","Although","However","Because of"],1,"Sau chỗ trống là mệnh đề 'the price increased', nghĩa nhượng bộ → 'Although'. 'Despite/because of' cần danh từ, 'however' không nối hai mệnh đề."],
  ["Both the manager ___ her assistant attended the meeting.",["or","nor","and","but"],2,"Cặp 'both ... and'."],
  ["Please lock the door ___ you leave the office.",["during","before","prior","until"],1,"Sau chỗ trống là mệnh đề → liên từ thời gian; hợp nghĩa nhất là 'before' (khóa cửa trước khi rời đi)."]
 ],
 qs:[
  ["The project was completed on time ___ the team worked overtime.",["because","because of","despite","so"],"Sau chỗ trống là mệnh đề, chỉ nguyên nhân → 'because'."],
  ["You can pay either by credit card ___ by bank transfer.",["or","nor","and","but"],"Cặp 'either ... or'."],
  ["___ the new manager arrived, productivity has improved.",["Since","During","Despite","Until"],"'Since + mệnh đề quá khứ', mệnh đề chính hiện tại hoàn thành."],
  ["The software is not only fast ___ also easy to use.",["but","and","so","or"],"Cặp 'not only ... but also'."],
  ["The office was renovated; ___, many employees still prefer working from home.",["however","therefore","because","although"],"Sau dấu chấm phẩy và trước dấu phẩy → trạng từ liên kết; nghĩa đối lập → 'however'."],
  ["Ms. Tran left early ___ she could catch the last train.",["so that","because of","in order to","unless"],"Mục đích + mệnh đề có 'could' → 'so that'. 'In order to' cần V nguyên mẫu."],
  ["Neither the printer ___ the scanner is working.",["nor","or","and","but"],"Cặp 'neither ... nor'."],
  ["___ the contract is signed, construction will begin.",["Once","During","Despite","Owing to"],"Sau chỗ trống là mệnh đề → liên từ 'Once' (một khi)."],
  ["Sales rose in Asia, ___ they declined in Europe.",["whereas","because of","despite","so that"],"Đối lập hai mệnh đề → 'whereas'."],
  ["Demand has grown rapidly; ___, the company is hiring more workers.",["consequently","although","despite","unless"],"Trạng từ liên kết chỉ kết quả → 'consequently'."]
 ]},

{id:"participle", kind:"grammar", title:"Phân từ và Cấu trúc phân từ", qtype:"phân từ",
 intro:"Phân từ hiện tại (V-ing) mang nghĩa chủ động, phân từ quá khứ (V3/V-ed) mang nghĩa bị động. Part 5 hỏi phân từ làm tính từ, mệnh đề quan hệ rút gọn và cấu trúc phân từ đầu câu.",
 sec:[
  {h:"V-ing hay V3?", r:["V-ing: chủ động, vật/người TỰ thực hiện hoặc GÂY RA cảm xúc (an interesting report, a growing market)","V3: bị động, bị tác động hoặc CẢM THẤY (an interested buyer, a revised schedule)","Cảm xúc: người thường đi với V3 (satisfied, impressed); vật gây cảm xúc đi với V-ing (satisfying, impressive)"], ex:[["Please review the attached file.","Vui lòng xem tệp đính kèm."],["The results were disappointing.","Kết quả đáng thất vọng."]]},
  {h:"Phân từ làm tính từ thường gặp", r:["V3: attached, enclosed, revised, updated, detailed, experienced, qualified, limited, required, proposed, scheduled, preferred","V-ing: existing, remaining, upcoming, leading, outstanding, rising, increasing, demanding, missing"]},
  {h:"Rút gọn mệnh đề quan hệ", r:["Chủ động: who/which + V → V-ing (Customers who wish → Customers wishing)","Bị động: which/who + be + V3 → V3 (Products which are made → Products made)"], ex:[["Employees participating in the survey will receive a gift.","Nhân viên tham gia khảo sát sẽ nhận quà."]]},
  {h:"Cấu trúc phân từ đầu câu", d:"Chủ ngữ của phân từ phải trùng với chủ ngữ mệnh đề chính.", r:["V-ing / Having + V3, S + V (chủ động; Having V3 = đã làm xong trước)","V3, S + V (bị động: Located near the airport, the hotel...)","Liên từ + phân từ: when/while/before/after + V-ing; once/if/unless/as + V3","Cụm cố định: as requested, as scheduled, as planned, as indicated, unless otherwise noted, if necessary"]}
 ],
 tips:["Hỏi: danh từ được bổ nghĩa tự làm hành động hay bị làm? Tự làm → V-ing; bị làm → V3.","Có tân ngữ theo sau phân từ → thường là V-ing (Customers wishing to return items).","'When/before/after ___ the form' + tân ngữ → V-ing."],
 samples:[
  ["Please review the ___ document before the meeting.",["attaching","attach","attached","attachment"],2,"Tài liệu ĐƯỢC đính kèm → phân từ quá khứ 'attached' làm tính từ."],
  ["___ in 1990, the company now has offices in 20 countries.",["Founding","Founded","Found","To found"],1,"Công ty ĐƯỢC thành lập → V3 đầu câu: 'Founded in 1990'."],
  ["Customers ___ to return items must present a receipt.",["wished","wish","wishing","wishes"],2,"Rút gọn 'Customers who wish' (chủ động) → 'wishing'. Câu đã có động từ chính 'must present'."]
 ],
 qs:[
  ["The results of the customer survey were very ___.",["encouraging","encouraged","encourage","encouragement"],"Kết quả GÂY RA cảm giác khích lệ → 'encouraging'."],
  ["Ms. Kim was ___ with the quality of the service.",["satisfied","satisfying","satisfy","satisfaction"],"Người CẢM THẤY hài lòng → 'satisfied with'."],
  ["The company hired several ___ engineers.",["experienced","experiencing","experience","experiences"],"'experienced engineers' = kỹ sư có kinh nghiệm (V3 làm tính từ)."],
  ["___ the report, Mr. Park sent it to his supervisor.",["Having completed","Completed","Being completed","Complete"],"Hoàn thành xong rồi mới gửi, chủ động, có tân ngữ 'the report' → 'Having completed'."],
  ["Products ___ in this factory are exported to Europe.",["manufactured","manufacturing","manufacture","manufactures"],"Sản phẩm ĐƯỢC sản xuất → rút gọn bị động 'manufactured'."],
  ["When ___ the form, please use black ink.",["completing","completed","complete","completes"],"'When + V-ing' (chủ động, có tân ngữ 'the form')."],
  ["There is a ___ demand for electric vehicles.",["growing","grown","grow","grows"],"Nhu cầu TỰ tăng → 'growing demand'."],
  ["___ near the airport, the hotel is popular with business travelers.",["Located","Locating","Location","To locate"],"Khách sạn ĐƯỢC đặt ở → 'Located near...'."],
  ["As ___, the shipment arrived on Monday.",["scheduled","scheduling","schedule","schedules"],"Cụm cố định 'As scheduled' = theo lịch."],
  ["Many attendees found the new registration process ___.",["confusing","confused","confuse","confusion"],"'find + O + adj'; quy trình GÂY bối rối → 'confusing'."]
 ]},

{id:"voice", kind:"grammar", title:"Thể (chủ động – bị động)", qtype:"thể",
 intro:"Câu bị động dùng khi chủ ngữ chịu tác động của hành động: be + V3. Part 5 thường cho nhiều dạng của cùng một động từ; bạn cần xác định chủ động hay bị động, rồi chọn thì.",
 sec:[
  {h:"Công thức theo thì", r:["Hiện tại đơn: am/is/are + V3","Quá khứ đơn: was/were + V3","Hiện tại hoàn thành: has/have been + V3","Tiếp diễn: is/are/was/were being + V3","Tương lai / khuyết thiếu: will/can/must/should + be + V3"]},
  {h:"Dấu hiệu nhận biết", r:["Có 'by + người/tác nhân' phía sau","Động từ ngoại động nhưng không có tân ngữ sau chỗ trống → bị động","Chủ ngữ là vật không thể tự làm hành động (The report ___ → was written)","Ngược lại: có tân ngữ ngay sau chỗ trống → chủ động"]},
  {h:"Nội động từ – không có bị động", r:["occur, happen, arise, rise, arrive, remain, appear, emerge, exist, result, expire, decline (giảm)","Sai: was occurred, is risen"], ex:[["The problem occurred last night.","Sự cố xảy ra tối qua."]]},
  {h:"Bị động + to V / + giới từ", r:["be required / expected / scheduled / asked / advised / encouraged / supposed + to V","be located in, be based in/on, be involved in, be satisfied with, be committed to, be equipped with, be designed for"]},
  {h:"Nhờ ai làm gì", r:["have / get + vật + V3: She had her car repaired.","have + người + V; get + người + to V"]}
 ],
 tips:["Bước 1: chủ ngữ tự làm hay bị làm? Bước 2: sau chỗ trống có tân ngữ không? Bước 3: chọn thì theo dấu hiệu thời gian.","Gặp nội động từ (occur, rise, arrive) → loại ngay đáp án bị động.","'is scheduled to/is expected to' là bị động cố định rất hay gặp."],
 samples:[
  ["The new policy ___ by the board last week.",["approved","was approved","has approved","approving"],1,"Chính sách ĐƯỢC thông qua (có 'by the board'), thời điểm 'last week' → quá khứ bị động 'was approved'."],
  ["All employees are required ___ the safety training.",["completing","complete","to complete","completed"],2,"'be required + to V'."],
  ["The problem ___ because of a software error.",["was occurred","occurred","is occurred","has been occurred"],1,"'Occur' là nội động từ, không có dạng bị động → 'occurred'."]
 ],
 qs:[
  ["The conference room ___ every evening by the cleaning staff.",["is cleaned","cleans","cleaned","is cleaning"],"Phòng ĐƯỢC dọn, thói quen 'every evening' → hiện tại đơn bị động."],
  ["The meeting has ___ until next Tuesday.",["been postponed","postponed","postponing","be postponed"],"Cuộc họp BỊ hoãn, không có tân ngữ → 'has been postponed'."],
  ["The products must ___ carefully before shipping.",["be inspected","inspect","inspected","inspecting"],"Sản phẩm ĐƯỢC kiểm tra → 'must be + V3'."],
  ["Our headquarters ___ in downtown Seoul.",["is located","locates","is locating","located"],"'be located in' = tọa lạc tại."],
  ["Several new employees ___ next month.",["will be hired","will hire","hire","are hiring"],"Nhân viên ĐƯỢC tuyển, 'next month' → tương lai bị động."],
  ["The marketing director ___ the proposal to the clients yesterday.",["presented","was presented","is presented","presenting"],"Có tân ngữ 'the proposal' → chủ động; 'yesterday' → quá khứ đơn."],
  ["The building ___ at the moment, so the main entrance is closed.",["is being renovated","renovates","is renovating","has renovated"],"Tòa nhà ĐANG ĐƯỢC sửa ('at the moment') → 'is being + V3'."],
  ["Ms. Lopez had her car ___ at a local garage.",["repaired","repair","repairing","to repair"],"'have + vật + V3' (nhờ sửa xe)."],
  ["Prices ___ sharply over the past year.",["have risen","have been risen","were risen","are risen"],"'Rise' là nội động từ → không có bị động; 'over the past year' → hiện tại hoàn thành."],
  ["The flight is scheduled ___ at 9:30 a.m.",["to depart","departing","depart","departed"],"'be scheduled + to V'."]
 ]},

{id:"tense", kind:"grammar", title:"Thì", qtype:"thì",
 intro:"Câu hỏi về thì luôn có dấu hiệu thời gian trong câu. Đọc toàn câu, gạch chân dấu hiệu, rồi chọn thì. Đồng thời kiểm tra hòa hợp chủ ngữ – động từ (số ít/số nhiều).",
 sec:[
  {h:"Hiện tại", r:["Hiện tại đơn: thói quen, sự thật, lịch trình – every, usually, often, always, generally","Hiện tại tiếp diễn: đang xảy ra, kế hoạch gần – now, currently, at the moment, this week","Hiện tại hoàn thành: has/have + V3 – since, for, recently, lately, already, yet, just, so far, over/in the past + thời gian","Hiện tại hoàn thành tiếp diễn: has/have been + V-ing – kéo dài đến hiện tại (for/since)"]},
  {h:"Quá khứ", r:["Quá khứ đơn: yesterday, last week, ago, in 2020, when + quá khứ","Quá khứ tiếp diễn: đang xảy ra tại một thời điểm trong quá khứ (when I called, he was having a meeting)","Quá khứ hoàn thành: had + V3 – xảy ra trước một hành động quá khứ khác (by the time + quá khứ đơn, before)"]},
  {h:"Tương lai", r:["Tương lai đơn: tomorrow, next week, soon, in the future","be going to: dự định đã có","Tương lai hoàn thành: will have + V3 – by + mốc tương lai, by the time + hiện tại đơn","Tương lai tiếp diễn: will be + V-ing – đang diễn ra tại thời điểm tương lai"]},
  {h:"Mệnh đề thời gian/điều kiện không dùng 'will'", r:["when, as soon as, before, after, until, once, if, unless + hiện tại đơn (hoặc hiện tại hoàn thành) để nói về tương lai"], ex:[["We will call you as soon as the parts arrive.","Chúng tôi sẽ gọi ngay khi linh kiện đến."]]},
  {h:"Hòa hợp chủ ngữ – động từ", r:["each / every / the number of + động từ số ít","a number of + danh từ số nhiều + động từ số nhiều","Cụm xen giữa (along with, as well as, of the...) không đổi số của chủ ngữ chính","Danh từ không đếm được → động từ số ít"]}
 ],
 tips:["Tìm dấu hiệu trước (since, by the time, last, next...), đáp án thường lộ ngay.","'By the time + quá khứ' → quá khứ hoàn thành; 'By + mốc tương lai' → tương lai hoàn thành.","Sau 'when/as soon as/once' nói về tương lai → hiện tại đơn, loại 'will'."],
 samples:[
  ["The company ___ its profits by 20 percent since last year.",["increased","has increased","increases","will increase"],1,"'since last year' → hiện tại hoàn thành 'has increased'."],
  ["By the time the manager arrives, we ___ the report.",["finished","have finished","will have finished","had finished"],2,"'By the time + hiện tại đơn' (nói về tương lai) → tương lai hoàn thành 'will have finished'."],
  ["Please call me as soon as the shipment ___.",["will arrive","arrives","arrived","arriving"],1,"Mệnh đề thời gian 'as soon as' nói về tương lai → hiện tại đơn, không dùng 'will'."]
 ],
 qs:[
  ["Ms. Kim usually ___ to work by bus.",["goes","is going","went","has gone"],"'usually' → hiện tại đơn, chủ ngữ số ít → 'goes'."],
  ["The design team ___ on the new logo at the moment.",["is working","works","worked","has worked"],"'at the moment' → hiện tại tiếp diễn."],
  ["Mr. Brown ___ the company three years ago.",["joined","has joined","joins","had joined"],"'three years ago' → quá khứ đơn."],
  ["Sales ___ steadily over the past six months.",["have grown","grow","will grow","had grown"],"'over the past six months' → hiện tại hoàn thành."],
  ["The train ___ by the time we reached the station.",["had left","has left","leaves","will leave"],"'by the time + quá khứ đơn' → quá khứ hoàn thành."],
  ["When I called, Mr. Garcia ___ a meeting with clients.",["was having","has","has had","will have"],"Hành động đang diễn ra khi một hành động quá khứ xen vào → quá khứ tiếp diễn."],
  ["By the end of this year, Ms. Wong ___ here for ten years.",["will have worked","has worked","worked","works"],"'By + mốc tương lai' → tương lai hoàn thành."],
  ["Each of the candidates ___ an interview next week.",["will have","have","having","are having"],"'Each of' → động từ số ít; 'next week' → tương lai."],
  ["The number of visitors to the museum ___ increased this year.",["has","have","are","were"],"'The number of' → động từ số ít → 'has increased'."],
  ["The new branch ___ next month, according to the announcement.",["will open","opened","has opened","had opened"],"'next month' → tương lai đơn."]
 ]},

{id:"adjective", kind:"grammar", title:"Tính từ", qtype:"tính từ",
 intro:"Tính từ bổ nghĩa cho danh từ hoặc đứng sau động từ nối. Part 5 kiểm tra vị trí tính từ, hậu tố và các cặp tính từ dễ nhầm nghĩa.",
 sec:[
  {h:"Vị trí", r:["Trước danh từ: a reliable supplier","Sau to be và động từ nối: become, seem, remain, stay, appear, look, sound, feel, prove","Sau 'make / keep / find / consider + O': keep the information confidential","Trạng từ có thể chen giữa: an extremely reliable supplier"]},
  {h:"Hậu tố tính từ", r:["-able/-ible: affordable, accessible","-ful/-less: helpful, careless","-ous: various, generous","-ive: effective, competitive","-al: financial, additional","-ic: economic, specific","-ent/-ant: efficient, relevant","-ary/-ory: necessary, mandatory"]},
  {h:"Cặp dễ nhầm", r:["considerable (đáng kể) / considerate (chu đáo)","economic (thuộc kinh tế) / economical (tiết kiệm)","responsive (phản hồi nhanh) / responsible (chịu trách nhiệm)","successful (thành công) / successive (liên tiếp)","comprehensive (toàn diện) / comprehensible (dễ hiểu)","reliable (đáng tin) / reliant (phụ thuộc)"]},
  {h:"Tính từ + giới từ", r:["eligible for, responsible for, available for/to","capable of, aware of, full of","similar to, comparable to, accessible to","familiar with, compatible with, satisfied with","interested in, involved in"]}
 ],
 tips:["Chỗ trống giữa mạo từ và danh từ → tính từ (hoặc trạng từ + tính từ đã có sẵn).","Chỗ trống sau 'be/become/remain' và cuối câu → tính từ, không chọn trạng từ.","Nếu có hai tính từ cùng gốc → đọc nghĩa (responsive/responsible)."],
 samples:[
  ["The new manager is very ___ to employee concerns.",["responsible","response","responsive","responsively"],2,"'responsive to' = phản hồi nhanh, quan tâm đến. 'Responsible' đi với 'for' và nghĩa khác."],
  ["The hotel staff remained ___ throughout our stay.",["help","helpfully","helpfulness","helpful"],3,"Sau động từ nối 'remain' cần tính từ → 'helpful'."],
  ["Only full-time employees are ___ for the annual bonus.",["eligible","eligibility","eligibly","elect"],0,"'be eligible for' = đủ điều kiện nhận."]
 ],
 qs:[
  ["The company offers ___ prices on all its products.",["competitive","compete","competition","competitively"],"Trước danh từ 'prices' → tính từ."],
  ["The new design is ___ to the previous one.",["similar","similarly","similarity","simile"],"'be similar to'."],
  ["Please keep these documents ___.",["confidential","confidentially","confidence","confide"],"'keep + O + adj'."],
  ["The report contains ___ information about the market.",["valuable","value","valuably","valuation"],"Trước danh từ 'information' → tính từ."],
  ["Mr. Han is ___ of handling difficult customers.",["capable","capably","capability","capacity"],"'be capable of + V-ing'."],
  ["The project required a ___ amount of time.",["considerable","considerate","considerably","consideration"],"Trước danh từ cần tính từ, nghĩa 'đáng kể' → 'considerable' (không phải 'considerate' – chu đáo)."],
  ["The instructions were ___ and easy to follow.",["clear","clearly","clarity","clarify"],"Sau 'were', song song với tính từ 'easy' → 'clear'."],
  ["Ms. Ortiz gave an ___ presentation on market trends.",["informative","inform","information","informatively"],"Giữa 'an' và danh từ → tính từ 'informative'."],
  ["Using public transportation is more ___ than driving to work.",["economical","economic","economy","economically"],"Nghĩa 'tiết kiệm' → 'economical'. 'Economic' = thuộc về kinh tế."],
  ["The weather in this region is highly ___.",["unpredictable","unpredictably","predict","prediction"],"Sau 'is' + trạng từ 'highly' → tính từ."]
 ]},

{id:"adverb", kind:"grammar", title:"Trạng từ", qtype:"trạng từ",
 intro:"Trạng từ bổ nghĩa cho động từ, tính từ, trạng từ khác hoặc cả câu. Đây là một trong những dạng từ loại gặp nhiều nhất trong Part 5.",
 sec:[
  {h:"Vị trí", r:["Giữa trợ động từ và động từ chính: has recently completed, will soon announce, is currently reviewing","Giữa be và V3 (bị động): was successfully completed","Sau động từ hoặc sau tân ngữ: reviewed the contract carefully","Trước tính từ / trạng từ: extremely busy, very quickly","Đầu câu, trước dấu phẩy, bổ nghĩa cả câu: Fortunately, ..."]},
  {h:"Hình thức", r:["Thường là tính từ + -ly: careful → carefully","Không phải mọi từ đuôi -ly là trạng từ: friendly, costly, timely, lively là tính từ","Cùng dạng với tính từ: fast, hard, late, early","Khác nghĩa: hardly (hầu như không), lately (gần đây), highly (rất, đánh giá cao), nearly (gần như), closely (sát sao)"]},
  {h:"Trạng từ thời gian, tần suất, mức độ", r:["already (đã – câu khẳng định), yet (chưa – phủ định/nghi vấn), still (vẫn), soon, recently, previously","always, usually, frequently, regularly, rarely, seldom","approximately / nearly / almost / roughly + con số","only, even, just, quite, rather"]}
 ],
 tips:["Câu đã đủ thành phần (S + V + O) mà chỗ trống nằm ở giữa hoặc cuối → gần như chắc chắn là trạng từ.","'has ___ + V3', 'is ___ + V-ing', 'be ___ + V3' → trạng từ.","Trước con số → approximately/nearly; trước tính từ → trạng từ mức độ."],
 samples:[
  ["The project was ___ completed ahead of schedule.",["successful","success","successfully","succeed"],2,"Giữa 'was' và V3 'completed' → trạng từ 'successfully'."],
  ["The store is ___ closed for renovations.",["temporary","temporarily","temporariness","temporal"],1,"Bổ nghĩa cho tính từ/phân từ 'closed' → trạng từ 'temporarily'."],
  ["___ 500 people attended the trade fair.",["Approximate","Approximation","Approximated","Approximately"],3,"Trước con số → trạng từ 'Approximately' (khoảng)."]
 ],
 qs:[
  ["Ms. Ito ___ reviewed the contract before signing it.",["carefully","careful","care","carefulness"],"Đứng trước động từ 'reviewed' bổ nghĩa cho nó → trạng từ."],
  ["The new printer works ___ faster than the old one.",["considerably","considerable","consider","consideration"],"Nhấn mạnh so sánh hơn 'faster' → trạng từ 'considerably'."],
  ["The meeting has ___ been rescheduled.",["already","yet","still","ever"],"Câu khẳng định, giữa 'has' và 'been' → 'already'."],
  ["The staff responded ___ to the customer's complaint.",["promptly","prompt","promptness","prompted"],"Bổ nghĩa cho động từ 'responded' → trạng từ."],
  ["Mr. Shah is ___ regarded as an expert in his field.",["highly","high","height","higher"],"'highly regarded' = được đánh giá cao."],
  ["Sales have increased ___ this quarter.",["significantly","significant","significance","signify"],"Bổ nghĩa cho động từ 'increased' → trạng từ."],
  ["We have been ___ busy since the holiday season began.",["extremely","extreme","extremity","extremes"],"Trước tính từ 'busy' → trạng từ."],
  ["The supervisor monitors the production process ___.",["closely","close","closeness","closed"],"Câu đủ S + V + O, cuối câu → trạng từ 'closely' (sát sao)."],
  ["___, the delayed shipment arrived before the event started.",["Fortunately","Fortunate","Fortune","Fortunes"],"Đầu câu, trước dấu phẩy, bổ nghĩa cả câu → trạng từ."],
  ["The company has ___ expanded into Asian markets.",["recently","recent","recency","more recent"],"Giữa 'has' và V3 → trạng từ."]
 ]},

{id:"p5-grammar", kind:"part5", title:"Câu hỏi ngữ pháp", qtype:"ngữ pháp",
 intro:"Câu hỏi ngữ pháp trong Part 5 là câu mà 4 đáp án khác nhau về CHỨC NĂNG: các dạng của một động từ (thì, thể, to V/V-ing), đại từ, giới từ – liên từ, từ quan hệ. Không cần hiểu hết nghĩa câu, chỉ cần phân tích cấu trúc.",
 sec:[
  {h:"Cách nhận diện", r:["Đáp án là các dạng của cùng một động từ: submit / submitted / is submitting / will be submitted → thì + thể","Đáp án là đại từ cùng ngôi: he / him / his / himself → vị trí","Đáp án trộn giới từ, liên từ, trạng từ: despite / although / however / because of → cấu trúc sau chỗ trống","Đáp án là who / which / whose / what → đại từ quan hệ"]},
  {h:"Quy trình 3 bước", r:["Bước 1 – Nhìn đáp án để biết câu hỏi kiểm tra điểm gì (5 giây).","Bước 2 – Phân tích câu: chủ ngữ, động từ chính, có tân ngữ không, sau chỗ trống là danh từ hay mệnh đề, dấu hiệu thời gian.","Bước 3 – Loại trừ đáp án sai ngữ pháp, chọn đáp án còn lại. Chỉ đọc nghĩa khi còn 2 đáp án đều đúng cấu trúc."]},
  {h:"Bảng kiểm nhanh", r:["Câu đã có động từ chính chưa? Chưa có → chọn động từ đã chia; có rồi → chọn phân từ/to V/liên từ","Chủ ngữ số ít hay số nhiều?","Chủ động hay bị động (có tân ngữ sau chỗ trống không)?","Dấu hiệu thời gian nào?","Sau chỗ trống là danh từ (→ giới từ) hay mệnh đề (→ liên từ)?"]}
 ],
 tips:["Mục tiêu thời gian: khoảng 20–30 giây cho mỗi câu ngữ pháp.","Nếu câu đã có động từ chính, mọi đáp án là động từ đã chia (is, was, will) đều bị loại.","Xem lại các chủ đề Thì, Thể, Liên từ, Giới từ, Đại từ khi sai nhiều."],
 samples:[
  ["The marketing team ___ the results of the survey next Monday.",["announced","has announced","will announce","announcing"],2,"Bước 1: các dạng của 'announce' → hỏi thì/thể. Bước 2: có tân ngữ 'the results' → chủ động; 'next Monday' → tương lai. Đáp án: 'will announce'."],
  ["___ the budget was limited, the event was a great success.",["Despite","Although","Because","However"],1,"Bước 1: trộn giới từ/liên từ/trạng từ. Bước 2: sau chỗ trống là mệnh đề → loại 'Despite' và 'However'. Bước 3: nghĩa nhượng bộ (ngân sách hạn chế nhưng vẫn thành công) → 'Although'."],
  ["Mr. Nakamura asked ___ secretary to reschedule the appointment.",["him","himself","he","his"],3,"Bước 1: đại từ cùng ngôi. Bước 2: sau chỗ trống là danh từ 'secretary' → tính từ sở hữu 'his'."]
 ],
 qs:[
  ["The contract ___ by both parties before the end of the month.",["must be signed","must sign","signing","has signed"],"Hợp đồng ĐƯỢC ký, có 'by both parties' → bị động 'must be signed'."],
  ["___ the factory was closed, workers were paid their full salaries.",["While","During","Despite","Due to"],"Sau chỗ trống là mệnh đề → liên từ 'While' (trong khi)."],
  ["Each department ___ its own budget.",["manages","manage","managing","are managing"],"'Each + danh từ số ít' → động từ số ít 'manages'."],
  ["The CEO, ___ will retire next year, founded the company in 1985.",["who","which","whom","whose"],"Thay cho người, làm chủ ngữ của 'will retire', sau dấu phẩy → 'who'."],
  ["If the client ___ the proposal, we will start immediately.",["approves","will approve","approved","approving"],"Câu điều kiện loại 1 → vế If dùng hiện tại đơn."],
  ["Ms. Diaz is responsible for ___ new employees.",["training","train","trained","to train"],"Sau giới từ 'for' → V-ing."],
  ["The report was ___ longer than the previous one.",["much","very","more","most"],"Nhấn mạnh so sánh hơn 'longer' → 'much'."],
  ["Please return the form ___ you have completed it.",["after","during","despite","due to"],"Sau chỗ trống là mệnh đề → liên từ 'after'."],
  ["Mr. Ali prefers to handle customer complaints ___.",["himself","him","his","he"],"Câu đủ thành phần, cuối câu → phản thân nhấn mạnh 'himself'."],
  ["The new branch, ___ opened last month, already has 500 members.",["which","who","what","where"],"Thay cho vật 'branch', làm chủ ngữ của 'opened', sau dấu phẩy → 'which'."]
 ]},

{id:"p5-wordform", kind:"part5", title:"Câu hỏi từ loại", qtype:"từ loại",
 intro:"Câu hỏi từ loại có 4 đáp án cùng một gốc từ nhưng khác loại: danh từ, động từ, tính từ, trạng từ (effect / effective / effectively / effectiveness). Đây là dạng chiếm nhiều câu nhất trong Part 5 và có thể làm trong 10–15 giây nếu nắm vững vị trí.",
 sec:[
  {h:"Vị trí → loại từ", r:["a/an/the/sở hữu + ___ + giới từ hoặc hết câu → DANH TỪ","a/an/the + ___ + danh từ → TÍNH TỪ","be / become / remain / seem + ___ → TÍNH TỪ","trợ động từ + ___ + V chính; be + ___ + V3/V-ing → TRẠNG TỪ","S + V + O + ___ (câu đã đủ) → TRẠNG TỪ","will / can / must / to + ___ → ĐỘNG TỪ nguyên mẫu","giới từ + ___ + O → V-ing; giới từ + ___ (không có O) → danh từ"]},
  {h:"Nhận diện loại từ qua đuôi", r:["Danh từ: -tion, -sion, -ment, -ness, -ity, -ance, -ence, -ship, -ism; người: -er, -or, -ee, -ant, -ist","Tính từ: -able, -ible, -ful, -less, -ous, -ive, -al, -ic, -ent, -ant, -ary","Trạng từ: -ly (cẩn thận các tính từ friendly, costly, timely)","Động từ: -ize, -ify, -en, -ate"]},
  {h:"Bẫy thường gặp", r:["Danh từ chỉ người hay vật (applicant/application) – cần đọc nghĩa","Danh từ số ít đếm được phải có mạo từ; không có mạo từ → chọn số nhiều hoặc không đếm được","V-ing hay V3 làm tính từ (xem chủ đề Phân từ)","Hai tính từ cùng gốc khác nghĩa (considerable/considerate)"]}
 ],
 tips:["Không cần dịch cả câu: chỉ nhìn 1–2 từ trước và sau chỗ trống.","Nếu còn phân vân giữa 2 danh từ hoặc 2 tính từ, lúc đó mới đọc nghĩa.","Làm nhanh dạng này để dành thời gian cho Part 7."],
 samples:[
  ["The new policy will become ___ next month.",["effect","effectively","effective","effectiveness"],2,"Sau động từ nối 'become' cần tính từ → 'effective' (có hiệu lực)."],
  ["Ms. Park answered the interviewer's questions ___.",["confident","confidence","confide","confidently"],3,"Câu đã đủ S + V + O, chỗ trống ở cuối → trạng từ 'confidently'."],
  ["The ___ of the new factory will create 300 jobs.",["construction","construct","constructive","constructed"],0,"Giữa 'The' và 'of' → danh từ 'construction'."]
 ],
 qs:[
  ["The company made a ___ decision to expand overseas.",["strategic","strategy","strategically","strategize"],"Giữa 'a' và danh từ 'decision' → tính từ."],
  ["Our ___ with the supplier has lasted for ten years.",["relationship","relate","relative","relatively"],"Sau 'Our', làm chủ ngữ → danh từ."],
  ["The manager spoke ___ about the company's future.",["optimistically","optimistic","optimism","optimist"],"Bổ nghĩa cho động từ 'spoke' → trạng từ."],
  ["Customers can ___ their orders online before shipment.",["modify","modification","modifiable","modifiably"],"Sau 'can' → động từ nguyên mẫu."],
  ["The hotel is ___ located near the beach.",["conveniently","convenient","convenience","conveniences"],"Giữa 'is' và V3 'located' → trạng từ."],
  ["The proposal was rejected because it was too ___.",["expensive","expense","expensively","expend"],"Sau 'too' và 'was' → tính từ."],
  ["Ms. Lin is one of the most ___ designers in the industry.",["creative","create","creation","creatively"],"'the most + tính từ + danh từ'."],
  ["The ___ of the merger surprised many analysts.",["announcement","announce","announced","announceable"],"Giữa 'The' và 'of' → danh từ."],
  ["The seminar will help participants communicate more ___.",["effectively","effective","effect","effectiveness"],"Bổ nghĩa cho động từ 'communicate' → trạng từ (so sánh hơn 'more effectively')."],
  ["All ___ must wear protective helmets on the construction site.",["visitors","visits","visited","visit"],"Chủ ngữ của 'must wear', chỉ người, sau 'All' → danh từ số nhiều 'visitors'."]
 ]},

{id:"p5-vocab", kind:"part5", title:"Câu hỏi từ vựng", qtype:"từ vựng",
 intro:"Câu hỏi từ vựng có 4 đáp án cùng loại từ nhưng khác nghĩa (complete / conclude / achieve / perform). Đây là dạng khó nhất của Part 5 với mục tiêu 850+, vì phải hiểu nghĩa câu và biết cụm từ đi kèm (collocation).",
 sec:[
  {h:"Cách làm", r:["Đọc cả câu, tìm từ khóa quyết định nghĩa (thường là danh từ/giới từ ngay sau chỗ trống).","Thử từng đáp án vào câu; loại đáp án sai collocation hoặc sai giới từ đi kèm.","Nếu không chắc, chọn đáp án hợp với ngữ cảnh công việc nhất rồi chuyển câu – đừng mất quá 30 giây."]},
  {h:"Collocation hay gặp", r:["hold a meeting / conference; make a decision / reservation / payment; take place / effect / action","meet a deadline / requirement / demand; reach an agreement; conduct a survey / an inspection","place an order; submit a proposal; launch a product; raise funds / prices","high demand; a wide range / variety of; a significant increase; full capacity","relevant experience; valid identification; competitive salary"]},
  {h:"Động từ + giới từ quyết định đáp án", r:["refrain from / prevent sb from / prohibit sb from","account for, apply for, qualify for","comply with, cope with, deal with","notify / inform / remind sb of","depend on, rely on, focus on, insist on"]},
  {h:"Cặp từ dễ nhầm", r:["raise (nâng – có tân ngữ) / rise (tăng – không tân ngữ)","lend (cho mượn) / borrow (mượn)","affect (động từ) / effect (danh từ)","remind (nhắc) / remember (nhớ)","expect (mong đợi) / anticipate (dự đoán) / await (chờ)"]}
 ],
 tips:["Học từ vựng theo cụm, không học từ đơn lẻ – xem thêm mục Từ vựng của app.","Giới từ ngay sau chỗ trống thường là chìa khóa (refrain FROM, account FOR).","Ghi lại các cụm từ sai vào sổ để ôn lại."],
 samples:[
  ["Please ___ the attached form and return it by Friday.",["conclude","complete","achieve","perform"],1,"'complete a form' = điền đầy đủ biểu mẫu. 'Conclude' (kết thúc), 'achieve' (đạt được), 'perform' (thực hiện) không đi với 'form'."],
  ["The company will ___ a meeting to discuss next year's budget.",["make","do","hold","take"],2,"Collocation 'hold a meeting' = tổ chức cuộc họp."],
  ["Due to high ___, the product is temporarily out of stock.",["request","demand","order","need"],1,"'high demand' = nhu cầu cao, lý do hết hàng."]
 ],
 qs:[
  ["Ms. Yamada has been ___ to regional manager.",["promoted","increased","raised","lifted"],"'be promoted to + chức vụ' = được thăng chức."],
  ["The hotel offers free ___ to and from the airport.",["transportation","transaction","transition","translation"],"'transportation' = phương tiện đưa đón."],
  ["Please ___ from using mobile phones during the performance.",["refrain","prevent","avoid","prohibit"],"'refrain from + V-ing' = hạn chế, không làm. 'Avoid' không đi với 'from'; 'prevent/prohibit' cần tân ngữ."],
  ["The new regulations will ___ effect on January 1.",["take","make","do","get"],"Collocation 'take effect' = có hiệu lực."],
  ["The warranty is ___ for two years from the date of purchase.",["valid","alive","present","active"],"'valid' = có hiệu lực (bảo hành, vé, giấy tờ)."],
  ["Our sales team ___ for 40 percent of total revenue.",["accounts","explains","reports","counts"],"'account for' = chiếm (tỷ lệ)."],
  ["Applicants must have at least three years of ___ experience.",["relevant","eventual","reluctant","frequent"],"'relevant experience' = kinh nghiệm liên quan."],
  ["The restaurant is ___ for its excellent seafood dishes.",["renowned","informed","aware","convinced"],"'be renowned for' = nổi tiếng về."],
  ["Please ___ me of any changes to the schedule.",["notify","tell","announce","say"],"'notify sb of sth' = thông báo cho ai về điều gì. 'Announce/say' không có tân ngữ người theo cấu trúc này."],
  ["The factory is currently operating at full ___.",["capacity","ability","quantity","volume"],"'at full capacity' = hết công suất."]
 ]}
];
