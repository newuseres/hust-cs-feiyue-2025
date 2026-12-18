# 套磁与面试经验

## 要不要套磁？

大家在论坛上看到的“套磁”“套瓷”“陶瓷”说的都是一回事。就正式申请而言，通常是指在拿到录取以前，通过邮件、当面交流等方式联系自己感兴趣的导师，了解对方的招生打算，同时也让老师对你的研究经历和兴趣有个初步的了解。

前面暑期科研一节已经讲过一些联系导师的办法。申请暑研时，我们可能还在试探自己喜不喜欢做这个方向。到了申请 PhD 的时候，老师很可能反过来问你，暑假做了几个月，接下来还有什么问题是你愿意花上几年时间去研究的？

至于大家最关心的“不套磁能不能录”，我们举两个例子。

* [UBC 计算机系](https://www.cs.ubc.ca/students/grad/admissions/application-components-required-documents/online-application)在招生问答中说明，申请前无须先联系教授。申请人多，老师也可能没有办法一一回复。
* [香港中文大学 CSE 的 MPhil / PhD 常规招生](https://www.cse.cuhk.edu.hk/admission/mphil-phd/regular-admission/)在 2027–28 学年的说明中鼓励申请人提前联系导师。通过院系面试或获豁免之后，还需要找到愿意接收自己的导师。

可见，即使都叫 CS PhD，申请的过程也可以很不一样。建议先读院系的 Admission 和 FAQ，再读老师主页上写给 Prospective Students 的几段话。老师要求填表的就填表，明确说不接受套磁邮件的也请尊重。申请授课型硕士，如果项目由院系统一招生，入学前也不需要确定导师，大家大可省下挨个给教授写信的工夫。先修课认定、语言豁免之类的问题直接问项目小秘就好。

## 什么时候开始？

经常有同学纠结，要不要等暑研做完、文章投出去以后再开始套磁？如果已经有一段能和老师聊得起来的工作，不妨先联系。等文章有了新进展，再给老师发一封简短的邮件，正好也有了下次交流的话题。

对于秋季入学、年底截止申请的项目，大家可以利用大三暑假整理简历、读文章、陆续联系老师。正在做暑研的同学，不妨在离组以前和导师约一次 meeting，听听老师对你继续在组里读下去的看法，也请他推荐几个方向相近的组。如果老师说要等网申结束才能看材料，就记下来，提交以后再按对方的要求联系。碰到有提前批、奖学金提名的项目，记得往前倒推时间。

## 套磁信怎么写？

申请季老师每天能收到十几封套磁信，如果清一色是客套话恐怕你也一样写客套话就很难出彩。套磁的关键不是客套，而是在邮件正文里给出一个具体的技术切入点，让老师能够知道你的特长，并且不用点开附件就能判断你是否适合自己的组。

下面假设一位在华科做过缓存替换算法实验的同学，想联系一位做存储系统的老师。人名、论文和项目情节都是为了举例虚构的。

> **Subject** — Prospective Fall 2027 PhD student interested in cache replacement (HUST)
>
> Dear Professor Chen,
>
> I am a senior majoring in Computer Science at Huazhong University of Science and Technology (HUST). I plan to apply to the PhD program in Computer Science for Fall 2027. Are you considering taking new students to work on storage systems?
>
> In my undergraduate research, I implemented a trace replay tool to compare cache replacement policies. On one workload, a policy that improved the overall hit rate actually made the slowest requests slower. I traced most of the slowdown to short bursts of writes.
>
> I read your recent paper on eviction under write pressure. Have you considered using the length of the write queue to decide when to switch policies? I would be interested in testing this idea on the traces we collected.
>
> I have attached my CV. If this is close to what your group is working on, I would be happy to discuss it over Zoom.
>
> Best regards,<br>
> Ming Li

这封信里最值得花时间的是中间两段。第一段讲自己的实验，第二段很自然地引到对方的工作。换一位做编译器的老师，只把称呼和论文标题改了，后面的话就说不通了。大家发信前也可以这样检查一遍。

没有论文怎么办？上面这位同学从头到尾也没说自己发过论文。复现时发现的一个现象、自己尝试过但没能解决的问题，都可以拿来讨论。反过来，写了“读了您最近的文章”，就要做好下一次 meeting 对方直接和你讨论这篇文章的准备。用 AI 帮忙润色英文的同学，尤其要检查它有没有顺手替你添上没做过的实验和没读过的文章。

附件一般放一份 PDF 版的简历，论文或项目主页给出能打开的链接。老师另有要求的按要求来。发之前再检查一下收件人、称呼、学校、入学年份，以及附件到底加上了没有。

## 收到回复以后

* **没有回复**。可以隔一两周在原邮件下简短地 follow up 一次，最好有点新内容，比如已经提交了申请，附上申请编号。仍然没回就先忙别的。项目允许直接申请、自己又很喜欢的话，不必因此把它从名单里划掉。
* **“I encourage you to apply.”** 如果只有这样一句话，按正常流程申请即可。对方若进一步问了研究细节，或让你网申后把编号发过去，记得逐一答复。
* **“Let's have a chat.”** 先确认日期、时区、会议链接和大致时长。没说需不需要做报告的话，回信时可以顺便问一句 “Would you like me to prepare a few slides on my previous research?” 北美有些地方有夏令时，约好后建议把会议放进日历，同时看看换算到你所在的位置究竟是哪一天。曾经有同学因为计算错日期而错过了会议。
* **老师说愿意接收**。可以表达感谢，问清接下来还要经过哪些院系审核、是否需要另行申请奖学金、什么时候能收到书面通知。网申和推荐信照常跟进，千万不要因为一次聊得很开心的 meeting 就错过其他项目的截止日期。

## 面试准备

### PhD 和研究型硕士

建议把自己最熟悉的一段科研准备成两个版本。一个不用 PPT，两三分钟，能在老师问起最近做什么时直接讲清楚。另一个配几页 slides，时间按对方的要求来，留出讨论的余地。很细的推导、实验设置和补充结果可以放在最后备用。自己从头到尾讲顺一遍以后，找实验室的师兄师姐帮忙，专挑他们没听懂的地方打断你。

还拿上面那封信为例。假如老师在你放出第一张结果图的时候就打断了你，接下来可能会有这么一段对话。

> 老师问，命中率都提高了，怎么还会变慢？你说的慢，指的是平均延迟还是尾延迟？
>
> 你说，平均延迟确实降了，但是最慢的那部分请求耗时更长了。我把 p99 延迟和写队列长度画在同一张时间轴上，发现几个峰值基本重合。
>
> 老师接着问，那怎么知道是写队列导致的？会不会只是那段时间请求本来就多？

如果当时只做到了画图这一步，完全可以坦白说目前还不能排除这种可能，再和老师讨论下一步怎么验证。比如在相同的请求到达序列下，只改变后台写回速度，看看峰值会不会跟着变。比起硬着头皮把相关性讲成因果关系，这样更容易把讨论继续下去。

另外，组里几个人合作的项目，讲到关键的地方记得交代清楚哪些是已有的工作，哪些是师兄师姐做的，哪些是自己做的。老师若问到你没参与的那部分，说明分工，讲到自己确实了解的程度即可。

### 还有什么问题想问老师？

面试最后，老师往往会把提问的机会留给你。除了组里下一步想做什么，也可以问问新生第一年的课题是怎么定的，平时和谁讨论得最多，最近一位入组的同学是怎样开始第一个项目的。对于自己很在意的经费和指导安排，也可以礼貌地询问。毕竟接下来几年和这位老师朝夕相处的是你自己。

面试过后，趁还记得，把答得不好的问题记下来。答应补发的文章、图表或代码也要在确认可以分享之后及时发过去。至于老师说什么时候会有下一步消息，记在选校表上就好。祝大家都能遇到聊得来的老师！

本节也参考了[华科光电等院系《飞跃手册》2019 版第四章](https://hust-feiyue.github.io/2019_feiyue.pdf#page=67)和[南科大同学关于套磁未获回复、后来却收到面试的经历](https://sustech-application.com/post/wangsc18)。
