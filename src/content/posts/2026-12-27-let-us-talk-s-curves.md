---
title: Let Us Talk “S-Curves”
pubDatetime: 2026-12-27T14:43
description: One humble line, and the whole story of a project
tags:
  - project-controls
draft: false
---
In project planning and controls, the S-curve is one of the most basic yet most powerful tools, something every project professional is expected to know as a matter of course. Yet for all its simplicity, it is often misunderstood, or never used to its full potential.

![image.png](/images/image-3.png)

If you are meeting it for the first time, an S-curve is simply a graph of **cumulative progress** (or of any continuously measured KPI, or Key Performance Indicator) plotted against time. It is easy to read at a glance, but there is far more to it than meets the eye.

# Why an “S”?

As the two charts below show, the curve resembles the letter “S”. A typical project starts slowly, as teams mobilise, designs are approved and materials are ordered. It picks up speed in the middle, when many activities run side by side. Finally, it eases off as it approaches completion, with testing, snagging and handover. The cumulative values trace that rhythm: a gentle start, a steep climb and a soft landing.

![image.png](/images/image-4.png)

![image.png](/images/image-5.png)

Two key points to remember:

·       **The time period can vary** with the project’s needs: daily, weekly, monthly, quarterly or even yearly.

·       **It need not show percentages.** It can also track other measurable parameters, such as cumulative man-hours, quantities achieved or production output.

**The key is that the plotted values are cumulative.** The bars tell you what happened in each period; the line tells you how far you have come. When the work builds up and then tapers off, that line takes the shape of an S. (Not every project produces a textbook S. A front-loaded or back-loaded plan will bend it differently, and that is worth noticing.)

One practical tip: before adding up percentages, agree on what gives each activity its **weight**, whether man-hours, cost or physical quantities. Different weightings produce different curves for the very same project.

# A Network, Not a To-Do List

Before telling Early and Late S-curves apart, we need a little context.

A project is made up of numerous activities, interconnected through logical relationships and dependencies. These determine the order in which work can be carried out. Activity A may need to finish before Activity B can begin. In real life, a foundation must be completed before the equipment can be erected on it.

![image.png](/images/image-10.png)

·       **Finish-to-Start (FS):** the successor starts after the predecessor finishes. This is the most common link.

·       **Start-to-Start (SS):** the successor can start once the predecessor has started

·       **Finish-to-Finish (FF):** the successor can finish once the predecessor has finished

·       **Start-to-Finish (SF):** the successor cannot finish until the predecessor starts. It is rare

·       **Lag and lead:** a lag adds a waiting period; a lead allows an overlap

# Float: The Schedule’s Breathing Space

A project has a defined completion date, and its activities are tied together by a network of logic. Together, these create some flexibility within the schedule: certain activities can be delayed, within limits, without affecting the project completion date. This window of flexibility is known as **Float** (or slack).

![image.png](/images/image-11.png)

There are two key types of float to understand:

·       **Free Float:** the time an activity can be delayed without delaying the early start of any immediate successor.

·       **Total Float:** the time an activity can be delayed without delaying the project completion date (or breaching a schedule constraint).

In the above diagrem, activity E has no free float, because moving it pushes F at once. It still has 2 days of total float, because the finish date holds. That float is **shared** by E and F: if E uses it, F loses it.

Total float is simply the difference between an activity’s late and early dates:

**Total Float = Late Start − Early Start = Late Finish − Early Finish**

**Late Start = Early Start + Total Float**

**Late Finish = Early Finish + Total Float**

In other words, total float is the breathing room between the earliest and the latest permissible start (or finish) of an activity. It can even turn **negative**, which signals that the schedule can no longer meet a required date without corrective action.

# Early and Late Curves: The “Banana”

Plot the S-curve using the **early dates** of all activities and you get the Early S-curve. Plot it using the **late dates** and you get the Late S-curve. The late curve lies on or below the early curve, and both arrive at the same finish. The space between them is the planned window within which progress can move. Planners affectionately call this envelope the **banana curve**.

![image.png](/images/image-6.png)

**A word of caution:** being inside the banana does not guarantee you are on time. The curve adds up all the work, so rapid progress on activities with plenty of float can hide a delay on the critical path. Always read the S-curve alongside the schedule itself.

# Now, What Do We Do with an S-Curve?

We begin by developing a project schedule (the Master Schedule, which once approved becomes the Baseline Schedule) and derive the Baseline, or Planned, S-curves from it, using both early and late dates.

As the project progresses, we measure actual performance and plot it against the plan. By comparing the two, we spot deviations, see where the project is falling behind or moving ahead, investigate why, and take corrective action where necessary.

![image.png](/images/image-7.png)

## Reading the example At the end of month 7:

![image.png](/images/image-8.png)

The project is behind its early plan but still inside the envelope. Is that comfortable? Not necessarily. Check the critical activities, look at the trend and ask what the team must achieve each month to finish on time. Here, the remaining 43% must be delivered in five months, an average of 8.6% a month.

·       **Actual above the early curve:** ahead of plan in volume; confirm the right work is being done

·       **Actual between the curves:** possibly fine; check the critical path and the trend

·       **Actual below the late curve:** a clear warning. Even the latest planned timing is not being met

## **The Bottom Line**

An S-curve will not tell you everything. It will, however, tell you quickly whether to start asking questions, and in project controls that is half the battle. So the next time one lands on your desk, don’t just admire the shape. Ask what it is trying to say.