const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/NoteMarkdown-dQ_ETHgt.js","assets/vendor-DspkyAdj.js"])))=>i.map(i=>d[i]);
import{_ as q}from"./index-DOgTJ_Zo.js";import{r as f,j as e,L as k,d as B}from"./vendor-DspkyAdj.js";import{u as L,P as W}from"./shared-DK8hWVAk.js";const N=`---
date: 2026-11-02
tags:
  - aws-exam
---
I have an AWS exam scheduled for the end of month that I am required to complete for work - so apologies in advance to the readers for having to read my logs today about networking or load balancing but alas, some days it be like that.

I think it's interesting to learn even though I don't directly work with these details day by day but I do hear them in passing in work conversations so am happy that I can understand some of these terms after today's lectures:

- HTTP carries url path, headers
- IP gets packets to right machine 
- TCP/UDP uses port to get to right program on machine 

- AWS has 3 load balancers (classic being deprecated):
	- application based - routes on URL, query string, paths
	- network based - routes on connection 
	- gateway based - sends traffic through third-party firewall applications for inspection prior 

Something super interesting (in this context atleast) that I learned today is that a load balancer will use its certificate to decrypt HTTPS traffic so the instance behind it will not have to work on that and just simply will receive the plain HTTP request instead. Hurrah! 


`,z=`---
date: 2026-12-03
tags:
  - agents
---
'The Bitter Lesson holds that knowledge we build into AI systems helps at first and is eventually outgrown by general methods' ~ [Freehand: The Bitter Lesson Comes to Agent Harnesses](https://huggingface.co/papers/2612.02442). This paper is #1 on HuggingFace today and here are some of my notes/learnings/thoughts/takeaways.

- Paper argues that for smaller models, the agent harness is useful. The harness refers to prompts on how to approach a task, tools and instructions on how to act, threshold rules to remember - in summary, decisions already taken before the model acts. 
	- This is good for smaller models that don't have planning capabilities, or the ability to build tools, or ways to collect context/memories

- However, harnesses are a 'cage' for frontier level models and control should be returned back to them. These models should be able to make decisions related to
	 1) what to do next i.e. the model strategy 
	 2) how to act on environment, how long to wait - execution
	 3) what context to carry into next  turns i.e. memory 

- The paper entitles this new harness: Freehand, which is to give model a shell, it's own memory, and meter/tracking and lets it decide everything else
	- can build it's own tools
	- memory is editable file so it can be pruned, condensed, checkpointed, can add screenshots within the file (vision tool)
	- meter for context size, tokens, cost, elapsed time 

![[Pasted image 20261203221633.png]]

- Results are really good! 
- For frontier models i.e. GPT-6 Astra, Opus paired with the alternative harness - it yields lower costs out of any harness and the fastest average runtime 
![[Pasted image 20261203221606.png|244]]

- Task scores are even higher! 
![[Pasted image 20261203222416.png|261]]

- The reason is that the paper argues that there's less procedural overhead with this alternative harness so models do not have to satisfy the procedures, but can organize work depending on task 
- Reducing tool calls/MCP schemas reduces the token bloat on each turn but model can create and draw on custom tools as needed 
- For small workflows, context is small and less turns are needed
- When it came to the trajectory logs, the higher costs and costs can be further explained by:
	- programs can be created for each task 
	- eliminate polling/loops as model has control 
	- memory can be curated on need basis 

Thoughts
- When it comes to implementation, I'm curious about learning more about how we can make such a harness applicable in industry/enterprise
- For instance, how can we ensure that our rules/procedural knowledge is being maintained if we know that the model has bash permissions and therefore that it could potentially modify rules/permissions/it's own harness configuration and grant itself additional permissions (throwback to the Huggingface x OpenAI incident)
- I know if I ask a model for the quickest fix it will sometimes give me a bandaid solution versus the best fix so I'm also curious about how the model - although it has access to the meter, - does it not have it's performance degraded as a result of it's access to this knowledge i.e. prioritizes quick fix solutions because it sees that there have been high token spend so far in the task.

Overall it's not that harnesses are unnecessary - these are helpful for small models but we need to identify the line where harnesses start becoming a constraint for frontier models. `,E=`---
date: 2026-11-08
tags:
  - thoughts
---
Happy Diwali! Short log as I've been busy with festivities and family events. 
![[Pasted image 20261108222635.png|195]]

I have been seeing lots of AI-generated posters in my Whatsapp forwards this year relative to last, and it made me think: *Why do all AI generated posters look the same?* I think there is an interesting reason which I'll go into in another future log about the technology i.e. RHLF/law of averages as well as human behaviour behind this phenomena. 
What are the tells that give away AI posters and is there anything we could do to make it look less AI-y? 

When I look at these posters, it's usually a mix of a few things:
- Too much busyness with words, details
- Having a lack of any fixed templates/references for the models to compare to 
- Generic texts i.e. ChatGPT voice 
- More is more 

I think less clutter and direction for specific art styles could have the biggest gains for the average person using these tools. Wishing everyone a happy Diwali and all of you a year ahead full of prosperity and good health and all good things! 
`,O=`---
date: 2026-11-01
tags:
  - python
---
- Came across [this video](https://www.youtube.com/watch?v=QVdf0LgmICw) while trying to understand the terminology behind something I had known intuitively about the scope of variables in Python
- **LEGB** stands for **Local, Enclosing, Global, Built-In** rules
	- **local** - variables defined within a function 
		- if updating variables within function, updates will remain in the context of function unless variables being updated are defined as global 
	- **enclosing** - in local scope of enclosing function (function levels up)
		- can use nonlocal statement i.e. to affect outer function variable updates  
	- **global** - declared at top of module (global keywords not necessary) 
		- if updating global variable inside function, need to explicitly state global keyword to make the outer global variable update 
	- **built-in** - names preassigned in Python i.e. min/max 
		- can actually be overwritten with custom functions, so need to be careful to not do that! (I did not know this actually)
- the order is important, it tells you order in which the rules are applied `,R=`---
date: 2026-11-05
tags:
  - aws-exam
---
Today I have learned the difference between S3 storage tiers so I'll explain them in my log for today. AWS S3 is actually ubiquitous in industry and most of the companies in the world use them as storage solutions. Interestingly, a pertinent example for the day is that NASDAQ stores past stock history in the S3 Glacier storage classes and by the end of this log, you'll understand why. 

![[C115D99F-F0E1-4F7F-A4D9-D96EAB3A9B7E_1_201_a.jpeg|263]]

S3 is known as AWS's storage solution. 
- All classes are atleast 99.999999999% (11 nines) durability meaning that if you store 10 million objects, only 1 object is expected to be lost every 10 000 years 
- Availability refers to how reliably you can access your data when requested 

Therefore, the tier of the AWS storage solution you pick will be dependent on how fast and often you require your data to be retrieved 

- S3 Standard is the default for frequently accessed data 
- If data in Infrequently Accessed, storage can be moved to S3 Standard-IA which is for data that is infrequently needed but must be retrieved instantly when requested
- Data can also be stored in One Zone-IA as well, but if the AZ is destroyed, owners must be accepting of needing to have data recreated 
- S3 Glacier Instant Retrieval is for data that does not need to be accessed frequently and can be stored in this other class but can be retrieved in milliiseconds when needed
- S3 Glacier Flexible Retrieval is the same, but rather taking minutes to hours (upto 12)
- Lastly, S3 Glacier Deep Archive is the same as above but could take from 12 - 48 hours 
- Intelligent Tiering can move objects between these tiers based on usage automatically  

![[Pasted image 20261105212516.png]]



`,H=`---
date: 2026-12-07
tags:
  - agents
  - theory
---
By a random fluke, I came across this essay today written by Rich Sutton called [The Bitter Lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html). It's interesting, I [read a paper](https://joharapurkar.com/daily/freehand-agent-harness-paper) with the title referencing this essay a few days ago but didn't make the connection until today.

This essays says that general methods that scale with computation are most efficient in the long run due to Moore's Law compared to systems with handcrafted rules and human knowledge. While we are building/researching, we often think of computation as constant but Moore's Law keeps ensuring more and more computation will be available. Therefore, building as you currently think does not work in the long run - only in the short term. The essay cites Deep Blue beating Kasparov in 1997 with search algorithms, but not human-coded knowledge about chess. 

This essay is from 2019 but this quote is a relevant observation for today: 

> [!Quote]
> "The bitter lesson is based on the historical observations that 1) AI researchers have often tried to build knowledge into their agents, 2) this always helps in the short term, and is personally satisfying to the researcher, but 3) in the long run it plateaus and even inhibits further progress, and 4) **breakthrough progress eventually arrives by an opposing approach based on scaling computation by search and learning."**

I think the main takeaways, especially for people working with agents, is that we should be looking at how we can avoid baking human knowledge into our agent systems. It'll help in short term, but not in the long term.  `,U=`---
date: 2026-11-27
tags:
  - agents
---
Hello readers! As someone who's been working with agents for almost a year now, I wanted to do a couple logs dedicated to how I understand agents and how I build them. In my day job, I am working to create agents to automate and make real world data workflows faster. 

I personally like to think of agents as a big while loop. While some condition, the agent will keep working and then after the condition is fulfilled, it will stop. 
\`\`\`
while condition:
	agent goes brrrrr
return final_output
\`\`\`

Agents are composed of 3 parts:
1. system - the design, architecture
2. data - the context, training examples
3. evaluations - this is important as bad evaluations can make a bad model look great. 

In this log, I will cover the agent system which has these pieces: planning and reasoning, memory, tools, actions, the environment and the LLM of course. I've done a [brief dive into evaluations](https://joharapurkar.com/daily/agentic-evals-are-not-an-afterthought) but will go into that in a future log, and data I can cover afterwards as well. 

The agent refers to a LLM that has planning and reasoning capabilities, memories, and tools that they will use in combination to guide their actions. They will observe the environment and will act in the environment. Going back to the while loop, this means the agent can take actions and after some result from the environment is returned, the agentic loop can stop.

Planning and reasoning capabilities can help agents break down problems. There's different types of reasoning (e.g. Chain of Thought or ReACT) but in general, reasoning helps us understand why agents might take certain actions. We can use their reasoning traces to debug and adjust prompts. For instance, an agent acts in a certain way - if we look at their reasoning traces, we can deep dive on why and adjust the prompting or some other parameter. 

Tools refers to external capabilities available to the model. For instance, a tool could include an isolated module such as disease-code-retrieval. We could instruct the agent that it has access to such a tool and we can provide a tool registry to the agent so that it can call this specific tool if the codes are needed by the agent to execute a task. 

Memory I have covered in a [prior log as well](https://joharapurkar.com/daily/memory-with-agents-in-smallville), and this refers to past experiences that can be used as specific knowledge for agents to further act on. Often, the context stream cannot retain all event data especially if agents are long-horizon working agents, so memory is important in these cases to ensure past insights can be compacted for agents to draw from afterwards for context. Not every agent needs memory - the alternative could be that data is being saved in external stores instead. In the project that I work in, rather than saving memories, we save states and checkpoints for the ID of the run so that future subagents or the agent continuing to work can retrieve that ID - I suppose in a way, this is closer to persistence rather than memory. 

The environment is what the agent works in and executes actions and uses the outputs to feed back into itself. For instance, if an agent needed to run a SQL query, it could have access to a Snowflake environment and warehouse to run the query and after running, it's outputs would be returned back to the agent. 

The LLM is the main brain - the reasoning agent and the degree to which it has control can impact the whole agent's flexibility. If it is the one deciding which steps to take next, which sub-agents to call, it will be a more agentic driven example. This is where the LLM is processing the memories, the plans and decide the tools to call and observe the outputs and deciding what to do next. Alternatively, if there is code deciding the next steps or actions, this is more of a workflow system rather than agentic. This dial of more agentic or more code-driven can be upto the designers of the agent system. 

![[Pasted image 20261127185946.png|489]]


`,G=`---
date: 2026-11-06
tags:
  - evals
---
Let's take a break from AWS content for today! (hurrah) Today I will answer some critical questions related to a topic I'm interested in which is AI evaluations i.e. ensuring agentic/LLM-generated outputs are reliable and dependable enough within the healthcare landscape. 

In a recent DS meeting I was co-leading, someone asked about why agentic evaluations are important as we have great models nowadays. Every new model hits new benchmarks and these great models are now great at producing excellent SQL and not straying from the plan, etc. Why are evaluations still important then?

It's a good question and to answer this, we have to separate the model from the system the model is deployed within. Although model scores are improving, this doesn't translate directly to 100% reliable production and system behaviour at all times. The benchmarks for top of the line models do not capture systemic metrics such as tool failure, API failures, context-changes or changes in user variability. Only system level evaluations can surface these. Even changing something as simple as a prompt could have regressions but these won't be caught unless evaluations are implemented (for example, running evaluations as a pre-merge check).

To capture these metrics, we must collect traces (i.e. step records, tool calls, outputs of a run) to evaluate such workflows. Only then can we measure metrics such as costs, latencies, tool success, task success. It's imperative to continue doing this even after launch. We also need to monitor for drift continuously so we can be proactive with changes to our products and systems and catch regressions early. These metrics can also be tied directly to business outcomes:
- collecting token costs means you can have better intuition about system scalability
- task completion metrics can help you understand operational reliability (especially critical in health)
- latency can help with understanding user experiences
Overall, evaluations matter greatly and must be a key counterpart to building agentic systems, not an afterthought. 


`,Y=`---
date: 2026-11-11
tags:
  - thoughts
---
Taking a break from AWS for today. I saw this tweet a while back and thought it was interesting and I'll try to put down my thoughts about this today - scrambled as they may be.

![[Pasted image 20261111205545.png|392]]

Even though we all think AI is so ubiquitous and life changing and it must be applied everywhere and there's nothing left for humans to do ... I really don't think that's the case at all. According to this graph, let's assume that the top 1-10% are the real AI heavy users that are good at their craft of learning how to turn AI into something that's useful/productive. That means there's the remaining rest of the world that has **little idea** about the potential of AI. The bottom 50%'s AI usage potentially limits to just thinking of ChatGPT as being a better-search tool than Google. In the bottom 50%, there's plenty of opportunities remaining to be solved with AI. 

I heard in a podcast that after the camera was invented, it was used initially for filmmaking but only if the camera was stationary as the sets changed, scene after scene. After 10 years of this, only then did technology catch up to the point that they were able to make cameras that moved easily and were not as bulky - which then revolutionized the field of filmmaking creating whole new professions. 

With every era of a new technology being introduced, there will be time needed for it to diffuse into the economy. With AI just being introduced, there's still years and years of exploration of AI being applied. In this world of AI, where everything is new and all of us learning to figure out how to work - then it remains that the biggest challenge would be our imaginations and figuring out how AI can be made helpful in every part of the world. 

In my work, I think about how even though we have agents today that we have created to mimic or replicate how humans work (similar to how early film captured theatre-style) maybe in the next phase, that will change. Maybe we'll identify new ways for agents to work that are more well-suited for agents and less for humans. There's still so much innovation to be had I think. `,X=`---
date: 2026-09-25
tags:
  - algorithms
---
The week has drawn to an end, hurrah!  Today the learnings are slim, had some meetings for an important project which took up quite a lot of my time and brainpower. 
Today I had just an algorithm-problem I solve. With these problems, I try to solve without AI assistance as well as time-box myself. 
I solved a variation of this [problem](https://python-forum.io/thread-32120.html). The aim was that I needed to find the first letter in a word that broke alphabetical order (i.e. the last E in Beehive). The way that I solved this problem included looking at the ord of the char while iterating through all the characters in the word. After reviewing the problem and taking some time away, I realize I could have just compared the characters with a (char1) < (char2) as Python can compare strings alphabetically.  Big whoop. I also did not ensure my function had consistent return types as when I had a failure, I returned the char but if a success, I didn't return anything at the end and should have returned None (not to mention raising a ValueError for invalid input). I think these problems I timebox myself to do are helpful as it helps me become a better thinker/programmer, which is incredibly important in the age of AI. I also realize something else I can do when writing a function is to create type hints before my code i.e. something like the following so that I can ensure I have the right returns. That's all for today! On and forwards! 

\`\`\`
def what_program_should_do(word:str) -> str | None:
\`\`\`

`,$=`---
date: 2026-11-04
tags:
  - aws-exam
---
Lots of more AWS exam preparation today. I am now fully confident and able to read and understand twisty-windy architecture diagrams like the following. Feel free to contact me to assist your comprehension of complicated architecture diagrams if you're out of tokens :) 
![[Pasted image 20261104112037.png|410]]

Here's an aggregate summary of many days topics on how your architecture flow would look like if you needed to access a web application (instance) on AWS infra. I will be following the below diagram which is an easier diagram to explain than the one above:

- First, you as the user would need to navigate to the web-address for the application (let us imagine the web address is the ELB which redirects traffic to one of three instances for the web application you are interested in)
- If you have visited the address prior, through DNS caching, then you will be able to visit immediately else you will have to navigate the Route 53 process to find the correct web address
- Then you will navigate to the ELB, which is hosted in public subnet i.e. accessible over public internet 
- Following this, the ELB will forward the request to be fulfilled by a instance in a private-subnet 
- Let us also imagine the ELB and private subnet and data subnets are all in the VPC (virtual private cloud). The ELB is simply in the public subnet of the VPC.
- This means these subnets in the VPC can route to each other through local routes and security groups can determine if these are allowable connections i.e. instance to ElastiCache is allow
- Then the request from your instance in the private subnet will redirect to the ElastiCache and if request has been cached, will return the request to the instance. Else, it will go to the RDS and read/write data and also cache that request in ElastiCache (if lazy-loading strategy)
- Then the request will go back to your private subnet and then ELB and then back to the end-user 
![[Pasted image 20261104105551.png|441]]

`,Q=`---
date: 2026-10-03
tags:
  - bayesian
---
I picked up a Bayesian Statistics textbook. It's common in everyday life to collect data to support our existing beliefs. Rather, the Bayesian approach starts with a prior belief, then assessing the data, and then most importantly, updating those beliefs based on how well your hypothesis explains the data. Evaluating competing hypotheses can help you update beliefs based on those hypotheses with greater probabilities. 
A bit untechnical for a daily-learning but hey ho, it be that way sometimes. 
`,V=`---
date: 2026-11-07
tags:
  - systems-design
  - aws-exam
---
A light log as it's Diwali and there's lots to do and celebrate! 

For some light reading, I picked up [Designing Data-Intensive Applications](https://www.goodreads.com/en/book/show/23463279-designing-data-intensive-applications) to gain more intuition about design of software applications and systems design.![[Pasted image 20261107222406.png|244]]

To my surprise, I find it to be a great counterpart to my AWS course study. It's nice to know that my studying for this exam isn't futile and the course knowledge is  relevant to understanding the design of applications better. 

The first chapter focuses on Reliable, Scalable and Maintainable Applications and I'll briefly define them here:
- Reliability: system should work correctly even in face of adversity
- Scalability: as system grows, there should be reasonable ways of dealing with that growth
- Maintainability: As different people work on the system, they should be able to work productively regardless if it's maintenance of current work or adapting to new use cases 

That's all for today! Happy Diwali! 
`,K=`---
date: 2026-11-29
tags:
  - agents
---
Covering agentic design patterns today - these are concepts I think is easy to intuitively understand but I found this [source from Anthropic](https://www.anthropic.com/research/building-effective-agents) that helps me put a name to all the different patterns I've worked with this year. 

Patterns:
- Prompt chaining - break problem into smaller steps
- Routing - route task to right LLM
- parallelization - split up work amongst threads
- Orchestrator workers - break into subtasks and assign workers for the subtasks 
- Evaluator-optimizer - create output, evaluate output and then iterate 

Prompt Chaining
- Instead of one LLM doing all the work, can break down task and then have different LLM's work on parts of the task
- Might be higher latency but easier if task is too complicated for one LLM to do
- A good example could be if user has questions for complicated multi-step queries involving database operations - one LLM could take the information from user and create a SQL query and execute, and then another LLM could take the outputs from the SQL and structure into a report for the end-user to read
![[Pasted image 20261129184629.png|565]]


Routing
- This pattern is used when there are different choices or categories for the input to be routed and each approach will have different LLM with different model or prompt for handling the input. The router agent will decide which LLM to route the query to. 
- This is good for money savings, time for example, routing to cheaper versus expensive models depending on query type. Also an example could be customer service agents where general queries go to an initial agent but another refund query goes to a payment specific agent. 
![[Pasted image 20261129185603.png|639]]

Parallelization
- Two types here! 
- Sectioning = section of parts of the input are routed to different LLM's so there's processing happening in parallel and then the combination can be aggregated.
	- A good example could be where one pathway is for generating response but the other pathway can act as a guardrail and determines if there is an inappropriate request. this means if the request is deemed appropriate, the answer can be sent to user. This approach reduces latency as multiple steps are done in parallel.
- Voting = running same query by various LLM's and aggregator will go by the most voted/majority answer from the separate paths 
	- A good example case is when deciding which numerical/quantitative answer to return back to the user, the correct answer is the one that majority of the LLM's have settled on.
![[Pasted image 20261129185958.png|583]]

Orchestrator workers
- Can use an orchestrator LLM to dynamically breakdown tasks 
- This is used when you have unpredictable work, and when the # and nature of subtasks is uncertain e.g. create Photoshop from scratch
![[Pasted image 20261129190628.png|583]]


Evaluator-optimizer 
- Here, the LLM can create a solution and this solution can goes to another LLM for feedback and this will continue in a loop until the an output is finally accepted i.e. output is totally optimized
- For this, there needs to be a 1) rubric for success and 2) LLM is capable of judging i.e. not subjective feedback
- This is good for when you need to make sure your output is optimized i.e. code can be reviewed by another agent and optimized until final code output is of high quality 
![[Pasted image 20261129190848.png|579]]

Your system could involve a combination of these design patterns e.g. one part is orchestrator-workflow and another is prompt chaining and these separate parts could be executed in parallel. `,Z=`---
date: 2026-11-25
tags:
  - aws-exam
---
I had my AWS Certified Developer Associate exam scheduled a few days ago and unfortunately... I am now fully qualified to implement load balancing with a fair share of data sharding, encryption (envelope method only!) with automatic key rotation, and API Gateway caching, especially for rather simplistic applications such as a to-do app.

![[Pasted image 20261125094007.png|202]]

All jokes aside, although I don't see certifications as being uber-useful in this day where you can search up anything and application > theory, as someone coming from a non-DevOps background, being mandated to take this exam by my workplace meant that I was getting paid to learn about what it takes to run applications in production. I think as companies are creating ambitious roadmaps and plans for the development of AI products, they are looking inwards at talent to identify ways they can grow and track their workforce's talents so the workforce is capable of building. The exam would be one such way. Even though there are a ton of AWS-specific products and tools I had to learn about, overall I did gain a good understanding application development practices. 

I'll try to summarize as best I can but I want to emphasize that this is not a comprehensive exam review. It's just a summary and key takeaways. 

The exam covers 4 overall sections and I'll go over the main learnings from these 4 sections:
1) Development with AWS services 
2) Security
3) Deployment 
4) Troubleshooting and Optimizations 

*Development with AWS services* 
When creating an application, you want it to be highly available, which means it's accessible in case there are failures as well as scalable which means the application is accessible to users - regardless of the amount of users. 
There are a ton of AWS-specific services such as Lambda which is serverless (don't need to manage server, microVM's run in the background) and it runs your code when triggered by events or asynchronously. 
S3 is storage services - there's different tiers and you can create event notifications so if something is uploaded to an S3, it could trigger an event. The event could go into SNS (simple notification service) and a subscriber, such as Lambda could receive the events. Alternatively, the event could go into a SQS (simple queue service) which the Lambda could poll. 
EC2 refers to virtual servers in the EC2 (Elastic Compute Cloud), and these are used to run applications. API Gateways are a front-door that expose the backend services such as AWS services.  

DynamoDB is a horizontally-scalable NoSQL database where you can query based on partition + sort-key combination. The advantage of this database over a relational database (RDS) is that it scales horizontally compared to RDS which is better when you have many joins/complex queries. If needing to query based on other keys, you could look into creating local secondary index or global secondary index depending on the keys you are looking at. With learning about DynamoDB, I learned about optimistic locking which is to prevent overwriting if there are two parallel writes at the same time, where the second write is rejected. Idempotency I also learned about which is to ensure that regardless of number of attempts, the end result should be the same. This concept is important especially when retries may be possible so you want to prevent any case of duplicate actions. This is especially helpful for financial transactions where you do not want duplicate withdrawals (duplicate payments would be nice though).

*Security*
AWS has their own tooling for identity access management. Usually, if you need to access a resource to trigger an event, the caller needs an identity based policy which is attached to your role i.e. developer or your user (however best practices are to attach to roles instead of specific users). Alternatively, the resource can have a resource policy attached e.g. S3 bucket access policy for reading. You can also connect your applications to Cognito for user pools for authenticating users or for identity pools, to exchange credentials for authorization by receiving AWS credentials. 

I also learned about encryption methods such as the symmetric method where you encrypt your data with a single-key, and then that key can be stored. Asymmetric encryption uses a key pair instead of one shared key. The public key encrypts and can be shared freely whereas the private key decrypts and is never shared. Envelop encryption involves using both a plain data key and encrypted key. You encrypt your data with a plain data key, and then discard the plain key. You store the data with the encrypted-key and then when it is time to de-encrypt, the encrypted key is sent to the key management store which then returns the plain-data key and that is used to decrypt your data. 

*Deployment*
Learned lots about traffic shifting and the various methods of updating applications in this section. For instance, to update applications, you can do it all-at-once which is good for testing/development but in production, you may want to instead use rolling with additional batches which means new instances with new application versions are created and although this could increase costs temporarily, you prevent downtime as the existing application versions still exist. There's also rolling which is updating instances a few at a time, or the Immutable approach which involves creating a new auto-scaling group with the new instances and then removing the old instances if deployment is successful. Blue green involves creating a new environment entirely and then swapping the URL's when ready. 
There's a ton of AWS specific services i.e. CloudFormation, SAM, CDK can help with managing the infrastructure as code and there's CI/CD tooling specific to AWS as well for the build/deployment steps such as CodeBuild, CodeDeploy, CodePipeline. 

*Troubleshooting and Optimizations* 
In this section, there are lots of AWS specific services to cover! You can create metrics or alarms and review past historical insights with CloudWatch and trace bugs with X-Ray. CloudTrail is for auditing. If encountering throttling errors which is when many requests are trying your service, you can implement retries with exponential back-off (exponential time waiting until re-trying) or caching. 
Caching is something you can do to optimize your application. You can set up caches in front of databases such as DynamoDB for recent-queries but also cache results from S3 through CloudFront (content delivery network) and you can set this up globally so results can be accessed from the cache if it has been accessed which is known as a cache-hit, else the result can be served from the actual service and then stored in the cache for future requests. Caching can also be set up in front of API gateways. 

Overall, it's great to understand these topics at a high-level and although the exam was super AWS-specific, I'm walking away with a better idea of what it takes to run an application in production and will definitely be carrying this understanding into the products I build next. 

![[Pasted image 20261125095434.png|252]]
(notes while studying for exam!)
`,J=`---
date: 2026-10-31
tags:
  - tools
---
One month ago, I had purchased a (one month) trial of a virtual machine that I needed for running some personal projects using Dokploy. My one month trial was successful and today I needed to move my setup to a virtual machine I have bought for a 1-year period. In doing so, I was surprised by how it was less daunting for me to setup my projects, and I am happy that I know a little bit more than I did before. I thought now would be a good time to record these learnings.

Firstly, what's difference between VM (virtual machine) vs Container vs Dokploy?
- VM runs separate operating system (OS) and kernel. I got a KVM (kernel based virtual machine). 
- Containers share a host's kernel with other containers - are quicker to load (there is no OS to boot) but worse for isolation. If the host kernel is compromised which could happen through processes escaping out of containers (container escape), all containers linked are also compromised. However, it is good to run trusted services on, like mine.
- Dokploy is something I run on top of Docker. It's a self hosted dashboard that tells Docker what to run/adds domains/HTTPS and is a nice UI to manage all your Docker projects.

Here are some foundational terms:
- Dockerfile = describes how to build image
	- Build recipe i.e. each Dockerfile line adds on to the recipe of the image
	- Layer order is important. Good Dockerfiles should have expensive/resource intensive steps at the top and frequently-changed steps afterwards. This is because of caching and reducing build time with Dockerfile. If steps are unchanged, their associated build items are cached. This means less time is needed for the overall build. 
	- However this is also important because you need to stay aware of packages/file versions and update when you can. A great example of why is because a couple days ago, the world was faced with this PHP and Node.js vulnerabilities.
	![[Pasted image 20261031221025.png|660]]
	- I had some applications using Node.js package in their images in my Dockerfile and I realized that I needed to wait for the maintainers to publish an update and then force a version update. My Dockerfile did not automatically update even after the version change was added because all the Dockerfile cache key sees are instructions/local inputs but not anything else i.e. version updates. After doing that, then I needed to redeploy.
- Image = immutable file system involving the dependencies, OS files, libraries and code, built by Dockerfile
	- Immutable because the layers are read-only, and when the Dockerfile is updated - a new image is made but the old is not modified. Each layer is identified by a separate content-hash.
- Registry = shared place to hold all images so it can be sent to other places i.e. production, someone else's computer
	- There are some open-source projects I was using that were stored in registries that I pulled images from to create my own container
- Container = image being run
	- The app running inside a container is what you as an end-user actually use. 
	- Persistent data lives inside volumes. I had stored my settings inside the volumes so it was easy to migrate across VPS changes.
	- Shares the kernel of it's host so if it ever needs a separate kernel/host, then the host has to change. 
- Orchestration (i.e. ECS/Kubernetes/Docker Swarm) can be useful for scheduling, removing failed containers, spreading work, scaling processes. 

`,ee=`---
date: 2026-11-20
tags:
  - aws-exam
---
Saw this on my X a week or so ago (the algo must know I'm studying for the exam ig)![[Pasted image 20261105101914.png|504]]

I can't summarize EC2 better than that but in case you are needing additional details, here they are: 

The EC2 instance is a virtual server that runs in the AWS Cloud. You can add a user-data script so that commands you need i.e. installing updates or software can be run as soon as you start an instance, can only do this at the beginning of starting an instance. 

There's an ungodly amount of options:
1) on demand instances - short-term, and cannot be interrupted
2) reserved comes in 1, 3 year plans options 
	1) standard reserved instance - where you can reserve for workloads. cannot change EC2 instance family but bigger discount. 
	2) convertible reserved where you can reserve for workloads but those that might change types so this one lets you change EC2 instance type
3) savings plan also comes in 1, 3 year plans options and here, you commit to a $ amount
4) spot instances - cheap but can be interrupted i.e. 90% off but 2 minute warning in case your instance is turned off. 
5) dedicated hosts - you can have an entire server to yourself, hurrah! 
6) dedicated instance - you get an instance but cannot control the server location. 
7) capacity reservation - you get on-demand capacity but you are billed regardless if you use or not. tied to a single availability zone. 
`,te=`---
date: 2026-11-09
tags:
  - aws-exam
---
Back to AWS content with exam looming soon. Learned about ECS today and finished that lecture for AWS. ECS refers to **Elastic Container Service** and this service lets you manage and control the different tasks/containers you will be running. 
ECS runs on a cluster which means that ECS decides where the tasks will go i.e. which machine will run your task. ECS is similar to Docploy that I had used earlier to manage my Docker container. 
2 ways that tasks can run:
- EC2 launch type which is where you manage the instances
- Fargate: serverless


`,ae=`---
date: 2026-11-14
tags:
  - aws-exam
---
So until yesterday, if I got an error code on a website, I would have lurked on Twitter for someone to explain to me. Now however, I am an error code connoisseur and may start posting my own error code takes. 

![[Pasted image 20261114200743.png|261]]

It's good timing learning this considering all the outages we've had lately. I covered API gateways today for my AWS exam and had to learn about these codes. To give an overview, if it's a 4XX error, this means it was a client-side error but if 5XX, this means it's the server side. 

For 4XX, we have:
- 400 = bad request, invalid i.e. if wrong format to the API 
- 403 = access denied i.e. missing auth or validation/API key 
- 429 = throttling which happens if many requests

For 5XX, we have:
- 500 = internal service error
- 502 = bad gateway which means backend sent wrong response 
- 503 = service unavailable
- 504 = timeout i.e. in API gateway, you will timeout after 29 seconds`,ne=`---
date: 2026-12-04
tags:
  - thoughts
---
I saw [this video](https://youtu.be/bFcob2p6u3A?si=PHvJDsMp4ZSsQSyN) today and I really enjoyed it for voicing some thoughts/ideas I have with execution with AI. Here are some screenshots from the slides that I particularly found impactful:

![[Pasted image 20261204210129.png|361]]
I resonate with this quote and would say it's the reason for the ambition behind my daily logs - I wanted to explain my learnings/thoughts-in-progress, and have a place where I can wrestle with a concept or topic and attempt to explain it simply enough + as well as reflect on thoughts that I've been sitting with, such as in this log. The best way to learn is to try to teach to someone else, and I try to do that here.

![[Pasted image 20261204210316 1.png|373]]

I am often asked by students/interns on why they should learn in the age of AI/accessible knowledge, and I would say to that as a self-learner/student myself, I think it's still important to learn/revise fundamentals and be able to understand the vocabulary of the subject you can be better at expressing your intent to the agent. 

English is such a vague language, and prompting something in the spirit of 'fix the animation' is not always best. But by learning terminology and getting familiar with fundamentals, this means you can be better at translating your intent into computer-readable language/code and therefore you can gain a lot more from working with AI. I'm always interested in finding out how I can learn with AI, my first version of attempting to learn with AI was with [my study buddy plugin](https://github.com/papihaj/study-buddy-plugin) but I need to explore more ways that are more human intuitive and enjoyable. 

![[Pasted image 20261204211158.png|374]]

I also agree that to be better at working with AI, you have to digest from a wide variety of places. You can't just camp out in your terminal all day :) I can vouch for Twitter/X for inspiration. I've been enjoying using web applications and trying to understand what I like and what I don't like and then trying to express my taste preferences into language so I can use in future projects. I also second that it's important to look outside of the internet. I love finding physical pieces of media i.e. magazines, brochures/pamphlets/wall art. 



`,oe=`---
date: 2026-09-23
tags:
  - machine-learning
---
After my 9-5, worked on coding multiple-linear regression from scratch. It had been a while since I had studied cost function, gradient descent and thought I was getting a little bit rough with the concepts. So I spent the last few days attempting to learn and use online resources, textbooks, etc. to review without relying on AI. 

A helpful resource while reviewing my fundamentals is this course Deep Learning AI's [Machine learning Specialization](https://www.deeplearning.ai/specializations/machine-learning?_gl=1*4kzwf1*_ga*MTEyNzM2NDc2Ny4xNzg5MTgzMjk5*_ga_FR2MZ1VLMS*czE3OTAyOTE0OTQkbzYkZzEkdDE3OTAyOTE1MTkkajM1JGwwJGgw). 

And late last night I finally was able to do it! My notebook has some pretty scrappy manual learning-rate logging but happy to have done it all with my brain. Next, I will be reviewing the lectures for logistic regression! On and forwards!  

![[Pasted image 20260924191300.png|492]]`,se=`---
date: 2026-12-17
tags:
  - machine-learning
  - models
---
I've been used to seeing gradient-boosted tree models e.g. XGBoost as the model ML algorithm for the past few years when working with complex datasets but it's interesting because in a short span of time, I'm seeing more and more of these specialized ML models being replaced with foundation models i.e. this [video](https://youtu.be/UB6hoWyh3B0?si=E-qZMlKef_53rF68), [in this article by Stripe](https://stripe.com/en-ca/blog/using-ai-optimize-payments-performance-payments-intelligence-suite). I wanted to go through this in this post and explore why. 

**What is XGBoost?** 
Before covering XGBoost - we have to cover decision trees. As a refresher, these models will recursively divide the feature space by finding the best feature to split the feature space. The feature is chosen that decreases the overall entropy - and the value of the leaf you reach at the end gives the tree's prediction.
The pros of these models are that it's super interpretable, requires little data preparation, can handle both numerical and categorical data.
The cons include that they do not generalize well, overfitting is a common phenomenon. The ratio of data points to number of features is important and if there are imbalanced datasets i.e. one class's majority > other class, the tree can be biased. You can also do some dimensionality reduction beforehand and also try to fix overfitting with pruning (removing subtrees/leafs), setting some maximal depth, setting number of samples at leaf node for separation to occur. There's definitely some feature engineering and labels required here - keep this in mind for later in this post. 

![[Pasted image 20261216154518.png|370]]

Decision trees being so overfitting-prone, bagging approach implementation can be considered. This involves boostrapping + aggregating. Bootstrapping is with datasets so you are creating various different datasets by sampling with replacement from the original and training models on each dataset. You can then aggregate results from all the trees for the final prediction. Boosting on the other hand involves combining weak learners into one strong models where you sequentially train models with each fixing mistakes of the one prior to it. That's how XGBoost works - each tree fits to the errors or the residual of the errors/loss in the model so far. You keep doing this until a stopping criterion is met. The final prediction sums the predictions from all the trees, scaled by learning rate. 

**Foundation Models**
Foundation models are large models trained on transformer architecture and can be adapted for different tasks. We all have used foundation models that are trained on text e.g. ChatGPT. After a base foundational model is made, these models can be fine tuned for domain-specific datasets through the process of fine tuning. 

Here, training for models is through self-supervised learning where you will essentially hide part of the data and ask the model to predict the hidden text which acts as a label. This is key because it means unlabelled datasets can be used for training. This is contrasting to the above method where labelled data is needed for XGBoost. 

Let's say we are working with biological data - normal large language models *could* be used to split genes into tokens but this may not provide relevant insights to biology. Instead biological models such as [CellGemma](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/) that want to predict how cells respond to drugs, could develop their own method of tokenization. In this case, CellGemma developed 20,000 dedicated tokens connecting to the genes so each token is a single gene instead. The science of tokenization is pretty interesting (note to self for future blog topic)

Why are foundation models becoming so popular? A few reasons based on my research:
- Outperforms conventional ML methods that requires labelled-data. Apparently in some cases, foundation models can match boosted tees with as little as 1% of data needs - reference [here](https://pmc.ncbi.nlm.nih.gov/articles/PMC13274287/). 
- Less feature engineering! The models can find the relationships instead! 
- In this video I linked above, the model can use attention to decide which inputs matter and ignore the rest. This cannot be done in XGBoost unless you explicitly create a feature encoding the past history. 

What is needed for a foundation model to be helpful? ([Reference here](https://sistemalabs.com/blog/what-is-a-foundation-model/))
1) Data - obvi
2) Patterns need to exist in the data so it can be learned by model
3) Downstream tasks for representations needed learned by foundation model to recoup costs of training 

What's most interesting is the parallel rise in tabular foundation models - I'll be going into [this](https://huggingface.co/blog/nvidia/nvidia-kumo-labs-tabular-language-prediction-model) in the next blog! Stay tuned :)  `,ie=`---
date: 2026-11-03
tags:
  - aws-exam
---
I have been making a ton of progress for my AWS certification exam that is coming up soon and today I covered 2 sections. One about relational databases/caching and the other about the internet web-address mafia, but more officially known as Route 53. 

1) Caching. For AWS to cache RDS, there are two main strategies:
	- Lazy loading which is where you can search cache and then on a cache-miss, read from the database and then cache this request so the next time, requests can be read quicker from the cache.
	- Write-through which is immediately after writing where you cache a request. 
	- You can incorporate TTL (time to live) rules so that cache-eviction process occurs to keep the cache small. When TTL expires, items are removed and in case the cache is full, the least recently used (LRU) cache items are removed first. But removing cache and knowing the timing of the TTL is always a guess/fuzzy rule.
	- *There are only 2 things hard in computer science: cache invalidation and naming things* ~ Phil Karlton

2) Next, DNS basics. 
To understand this, we have to first ask ourselves, how does your internet browser know what address to direct to when given a website, joharapurkar.com for instance? 
Well, your browser has to first check your stub-resolver whether the website has been accessed. If so, then it looks up the address from its cache. But if this is the first time, then it goes to the Local DNS Server, run through your internet provider who does the following look ups: 
- It starts at the root DNS server that is organized by multiple organizations (coordinated by ICANN). It doesn't know individual websites, so it will then direct the local DNS server to search for just the .com (TLD) part. 

![[Pasted image 20261103200303.png|572]]

Then the local DNS server will then ask the TLD DNS server which will return with the address of the SLD DNS server, a name-server (for example Amazon Route 53) that holds records for the SLD (joharapurkar.com). The local DNS server will then route to that server which will return back the actual IP address. This will then be stored in the DNS server's cache and then pass this to the browser which connects to joharapurkar.com using this address.

I think it's so interesting that there's this 'I know a guy' kind-of-chain that you have to keep following until you get your answer. It's actually surprising that the whole internet works this way and it happens in the background whenever you go to a new web-address. Kudos to the internet mafia. `,re=`---
date: 2026-11-15
tags:
  - aws-exam
---
idempotency: processing same request twice should have same effect as processing once

This is a term I have come across a few times over the course of my study. We can take financial transactions as an example to understand this. 

Let's say you have to send a single withdrawal request for 50 bucks. However, behind the scenes, let's say there two attempts that occur, the second being another attempt because in the first attempt there was some situation - a failure or timeout. But this attempt however could re-start running. 

If this happens, then at the end of the withdrawal request, 100$ should not be withdrawn accidentally. The reason why this doesn't happen is that the the second withdrawal could be prevented. One way to prevent this could be to incorporate something like a lookup in a withdrawal-processed table to see if the withdrawal has gone through. 

We would check based on the ID of the transaction, and this is called an idempotency key.

If the first attempt did not go through, then it will not be logged in the table and then we can ensure that the first attempt was unsuccessful and why the second one will be allowed to process. If a retry with this ID appeared in the table, then it would mean that the first attempt was successful and the second attempt will simply just return the successful response from the first attempt. No matter the amount of retries, the same result should be shown. 

In day to day life, this concept is similar to pressing an elevator button. If you press once or ten times, it will still bring you to your requested floor at the same time. 
`,le=`---
date: 2026-11-13
tags:
  - aws-exam
---
Covered Lambda functions today. It's a pretty major topic for the AWS exam.

The main feature about Lambda functions is that it's serverless, which means you do not have to manage a server. You, as a client can trigger the function to get some information back which is the synchronous approach. You then have to wait for the Lambda to return back information. The alternative is the asynchronous approach where the caller will invoke the Lambda but not need the output back i.e. if there's an event that causes the Lambda to be triggered, the output from the Lambda could go somewhere else i.e. destinations. 

For Lambda to access other applications i.e. S3 file or SNS or something else, it needs the execution role. Event source mappings may be needed for polling. But for other applications to call Lambda, they need to be added to the Resource based policy for Lambda. 

There's some limits that have to be known for the exam:
- there's a 10G maximum for memory allocation
- there's a 15 minute maximum execution time 
- environmental variables possible are only allowable upto 4 KB
- disk capacity in the temporary folder is up to 10 GB
- concurrent executions are 1000 (but these can be increased)

Eagerly looking forward to the day where I do not have to recite temporary storage size limits for Lambda functions or have to know concurrency limits at the top of my head or memorize the fields in a CloudFormation doc. Did you know AWS has services such as CloudFront, CloudFormation, CloudWatch and CloudTrail? Their naming is on par with OpenAI's earlier model naming strategy 😆
`,he=`---
date: 2026-12-05
tags:
  - agents
---
Today I was deep-diving into research for harnesses and context engineering. I came across this slide in a [Stanford Lecture video](https://youtu.be/Vr1NzH8bT44?si=pYV_YtfJgzv7ex_d), which reinforces that minimalistic harnesses are best when working with models. 

![[Pasted image 20261205224701.png|359]]

I keep seeing this idea reiterated across the board that minimalistic harnesses are key for reducing context bloat and to give control back to the model - goes along with this [paper I read](https://joharapurkar.com/daily/freehand-agent-harness-paper) a couple days ago (the Freehand harness was actually >> Pi in that paper). Since open source models are so strong now, I think it's a good time to revisit my harness and I also like not having to be tied to a single provider. I'll be doing my experiments and reporting back, after I do an [ōsōji](https://www.japanhouselondon.uk/read-and-watch/osoji-how-japan-makes-a-fresh-start-at-new-year/) of my skills and plugins.

`,de=`---
date: 2026-10-10
tags:
  - machine-learning
---
Happy to announce that I have been successful in coding logistic regression from scratch without using any ML libraries such as scikit-learn. Previously in my last entry, I covered the theory behind logistic regression and how it differs from linear regression. Although coding LR by looking up formulas was tricky, the most difficult part for me was understanding how to ensure I was performing the right order of matrix operations with numpy. 
![[Pasted image 20261010222627.png]]

The example dataset I am using has features: exam_score1 and exam_score2 and the target is binary (1, 0). 

When computing the predictions, the order of operands matters for whether we are doing the dot product of X with weights OR weights with X. The number of columns of the first matrix must equal the number of rows within the second matrix. Another way of saying this is that the inner dimensions must match. The best part is that numpy is flexible with 1D arrays and will infer orientation depending on where you put the weights. 

![[Pasted image 20261010221214.png|377]]

We know that the number of rows for the X-values will correspond to m (i.e. number of student records) and there will be only one Y-value for each of the m rows of students. As such, the weights will be (2,) as we only have two weights corresponding to the two features. X will be (m, 2) with m corresponding to the size. 

According to the [matmul documentation with numpy](), if the first argument is 1D, it will have 1 added to the front of it and if the second argument is 1D, the 1 will be appended to it. 
![[Pasted image 20261010221801.png|481]]

This means depending on the order, the numpy shape of the weights will change and it could be shaped as a row or as a column. So what we can do is do the dot product of X @ weights which means this is interpreted like (m,2) @ (2,1). This will work! The output shape is (m,) with one prediction per student, and b can be added to each.
If it was the other way around with (1,2) @ (m,2) here the inner dimensions do not match, and numpy will throw an error. 

`,ce=`---
tags:
  - probability
  - machine-learning
date: 2026-09-24
---
Short note for today. Spent some time getting my website updated so I can upload my daily-learnings. I set up a folder to store my Markdown notes (I'm using Obsidian as my UI) and have the folder synced to Github to make this daily learning writing process as easy as possible.
Lots of learnings today:
1) Re-learned that the logistic regression function is basically the linear regression model outputs (weights * x-values plus b-intercept) - after it is transformed by going through the sigmoid function. Since the outputs of the sigmoid function are between 0 and 1, this means the logistic function can have its outputs interpreted as a probability.  
![[Pasted image 20260925014557.png]]

2) Weighted probabilities. I tried a weighted-probability [puzzle](https://leetcode.com/problems/random-pick-with-weight/) today which was definitely challenging. I understand the way to solve these problems in general is to take the number of possible outcomes and ascribe probabilities for the range depending on the problem. This problem in particular requires you to compute prefix sums so this means it's probability of it or a number below it is equal to it's prefix sum over sum of all numbers. You then are asked to return an index - and if you randomly generate a number in the range of the prefix-sum total, you can identify which index would be returned. This type of thinking is something I understand now and will further develop. 
3) Started using Muse. Hehe I call mine Rocky. 
[![Rocky amaze - “Fist My Bump!” - Project Hail Mary Andy Weir T-Shirt|403](https://images.teepublic.com/derived/production/designs/79318467_0/1756103300/i_p:c_ffffff,s_630,q_90.jpg)](https://www.google.com/url?sa=t&source=web&rct=j&url=https%3A%2F%2Fwww.teepublic.com%2Ft-shirt%2F79318467-rocky-amaze-fist-my-bump-project-hail-mary-andy-we&ved=0CBYQjRxqFwoTCKCfz9iIiZcDFQAAAAAdAAAAABA5&opi=89978449)`,ue=`---
date: 2026-09-28
tags:
  - algorithms
  - machine-learning
---
Hallo gentlest readers. Today was the start of the work week and work projects are going crazy. Lots to do. After work, I did try to allocate time for a daily [LC](https://leetcode.com/submissions/detail/2156207093/) of the day, an exercise I do to prevent my brain from atrophying.
In this problem, I needed to re-position the array elements such that non-zero elements were moved to the beginning and then zero elements afterwards, while keeping the order of the non-zero elements. I was initially stupid and coded up an approach that involved looping over each element, and then swapping elements if they were non-zero with a zero-element. After I got the worst-time complexity score known to man (O(N2) with the repeated swapping), I watched a video and learned that a better way to solve this problem would be to move the non-zero elements to the beginning of the array (keeping track of exactly where with something like a last-seen pointer) and then replacing all elements after that pointer with a zero - this is O(N). Bam! Super elegant. 

Next, also revised logistic regression. I re-learned that the cost function for logistic regression is not the same as for linear regression (the squared cost error) due to the fact that you cannot obtain a convex function with plugging the sigmoid in the cost-function and if used, you would end up with many local minima instead of a global minimum during gradient descent. Instead, this other cost function log loss (binary cross-entropy) can be used.

Further, to prevent overfitting with regression there are 3 methods:
- Increase number of training examples -> the model will likely find a more generalizable model that does not have high variance
- Work on feature selection -> Can combine or exclude features even with the same amount of training data and see if this improves model
- Regularization ->  Shrink the parameter weights towards 0
	- L1 reduces some weights to 0, in effect removing them 
	- L2 shrinks all weights towards 0, but never 0
`,me=`---
date: 2026-10-07
tags:
  - machine-learning
---
Have come quite a long way to re-understanding logistic regression today. I find Andrew Ng’s lectures very helpful for gaining intuition to think about these models. 

To review, linear regression works well when you want to predict some continuous value. However, let’s say you wanted to predict a class instead i.e. 0 or 1. If so, then you would have to set a threshold so some values are represented by the 0 class and others by the 1 class. What’s important to remember is that this linear regression line is unbounded. So if there's a change in the line depending on the data - especially on extreme ends, the line could wrongly misclassify values. Linear regression is also not great when computing probabilities as it can extend below 0 and above 1. Instead, if you take this line, and transform it through the sigmoid function - you will get the logistic function which outputs a probability (P). What's most important about this curve, is that it is bounded so if you have very small X-values, the line will asymptote towards 0 and if you have very very large X-values, the line will asymptote towards 1. 
![[Pasted image 20261007205245.png]]

If you needed to interpret this model such as through the following example, you consider the log of odds. For instance, defaulting increases by 0.102 log of odds with every day of being delinquent ;) The log odds of defaulting with B-usage is 0.008 higher compared to not having B-usage. (I'm definitely off in my interpretation of these acronyms, forgive me reader as I pulled this image from Google).  ![[Pasted image 20261007205532.png]]

In order to retrieve the best logistic regression function, the method of Maximum Likelihood Estimation is used which gives us the cost function for logistic regression. The cost function from linear regression cannot be used as the squared-difference between prediction through sigmoid and the actual target label would result in a non-convex curve. This means gradient descent may not be able to find the global minimum and could land in a local minimum instead.![[Pasted image 20261007205955.png]]
To find the best line, we use the process of gradient descent: you compute the derivative of the cost to update the weights and b-value by taking a step (through learning rate) in the opposite direction of the derivative. This means you get values that are closer to the minimum cost/error. We repeat this process until the costs/error plateaus. These are the formulas here. ![[Pasted image 20261007210256.png]]

`,ge=`---
date: 2026-11-26
tags:
  - agents
---
Hello readers! As I have completed my AWS certification, we are now back to our regularly scheduled programming! I never again want to hear or discuss data stream sharding in my lifetime (or atleast a week or two).

Today I thought I would talk about memory - a subcomponent of agent systems. I'll explain why memory is so interesting to me further below. Memory refers to a module that records agent experiences and is needed for agents, especially when they are performing long horizon tasks as the current context window may be unable to hold all the event stream data.  

I came across this paper [Generative Agents: Interactive Simulacra of Human Behavior](https://arxiv.org/abs/2304.03442) while doing research into memory to understand more about how I can score memories effectively. 
It's an interesting paper and I could dedicate a whole another log to get into it completely. In brief, the researchers enabled twenty-five agents to interact with each other using natural language in a Smallville/sandbox environment to participate in social behaviors. 
![[Pasted image 20261126223200.png]]
"For example, starting with only a single user-specified notion that one agent wants to throw a Valentine’s Day party, the agents autonomously spread invitations to the party over the next days, make new acquaintances, ask each other out on dates to the party, and coordinate to show up for the party together at the right time"

When agents are interacting in their environment, they will look at their memory stream and retrieve relevant memories to determine their next actions. These memories retrieved can help agents determine plans and they can use their memories to guide their reflections which will go back into the memory stream for future uses. 

![[Pasted image 20261126223645.png]]

When it comes to memory, this is the scoring used in the paper: 
1) recency - higher score to memory that was more recent. Can use exponential decay functions to creating scoring algos so recent memories score higher. 
2) importance - higher score to memories that are more important and in this paper, they just prompted the language model to output integer scores at the time of creating the memory object. 
3) relevance - higher score to memory objects related to current situation based on query memory. This is with creating embedding vectors of the memory and then creating a score for relevancy based on the current query's memory vector. 

Based on many memories, reflections can be created. These are higher-level and generated periodically. The agent's recent memories can be queried to extract key insights and can be stored in the memory stream. This allows agents to reflect on memories as well as reflections.  

Memory was something that was most interesting to me. When it comes to agents such as OpenClaw from earlier this year, or rather any agent - we see instances of the agent performing actions that don't align with user visions e.g. deleting all emails even though the user may have requested to not have emails deleted unless the agent had confirmed with the user. The fact that the agent may have continued to do so means there's could have been a failure in the memory module because from the agent perspective, the importance of this specific user instruction was not given high importance. Such errors are helpful for debugging as following this mistake, the memory module can be reprogrammed to enable better importance scoring algorithms. 

But of course, memory is only one piece. I'll be exploring future pieces of the puzzle in future logs. Sidenote: I think it's so interesting how researchers are abstracting human processes and behaviours to replicate in AI agents. `,pe=`---
date: 2026-10-26
tags:
  - neural-networks
  - machine-learning
---

Update: Have really enjoyed brushing up on my AI/ML fundamentals and through my daily-note learning series, reviewing notes and fundamentals that I had known like the back of my hand at one point in time. 

- As discussed in previous notes, the activation functions used can vary especially for hidden and output layers
- why are activation functions needed?
	- if only linear activation functions used in all units, no different than a linear regression model - linear function of a linear function is just linear
- for multiclass classification, can use softmax function
- the function involves computing each output, exponentiating the outputs and then divide each by the sum of all exponentiated outputs of other neurons (itself included)
![[Pasted image 20261026202606.png|386]]
- There is a unique feature about this activation function compared to other activation functions, which is that each output requires **all element**-wise exponentiated outputs to be computed before computing the final proportion to generate final activations
	- With application in Tensorflow, need to apply numerical stability (linear activation function and then loss with SparseCategoricalCrossEntropy, from_logits). Then need to apply \`tf.nn.softmax\` to convert back to probabilities.
![[Pasted image 20261026203927.png|544]]

- In general, Adam (Adaptive Moment estimation) Algorithm can adjust the learning rate/alpha so in gradient descent, you can reach minimum faster
	- each weight, bias will get it own learning rate
	- if parameters are moving in same direction, increase learning rate
	- but if parameters are oscillating, decrease learning rate 

What are convolution layers?
- Each unit will only receive a region/limited window of previous layer's activations, not all
- reasons?
	- faster computation 
	- less training data/less prone to overfitting
- CNN = when a neural network has many convolutional layers
`,ye=`---
date: 2026-10-22
tags:
  - neural-networks
  - machine-learning
---
Training a neural network involves 3 steps:
1) Create the neural network (covered in previous note)
2) Determine the loss function/cost function to be used.
	- If dealing with a binary classification problem, can use binary cross entropy
	- If regression, can use mean squared error
3) Use gradient descent to update weights to minimize loss/cost function.

- When it comes to activation functions, these are the commonly used functions:
	- ReLU
		- The function is g(z) = max(0, z)
	- Linear Activation Function. 
		- The function is g(z) = z
	- Sigmoid Function
		- The function is g(z) = 1/(1+e^(-z)) 
We need activation functions in a neural network different than just linear functions in order to capture non-linear patterns in the data. 

There's a reason the field has progressed towards using ReLU activation functions (especially within the hidden layers).
It's because:
1) Compared to sigmoid function which includes exponentials, it is quicker to compute ReLU and this leads to more efficiency during gradient descent.
2) The sigmoid function has two parts of the graph that are flat, so minimizing the loss with gradient descent process is harder than in ReLU which only has a single flat portion in the curve. This causes a vanishing gradient problem because the partial derivative in these regions would be close to 0 in these flat regions which means that weight updates would stall.
However, for the output layer (depending on the final answer), the above activation functions may be useful in those cases.`,fe=`---
date: 2026-10-11
tags:
  - machine-learning
  - neural-networks
---
Had a good revision of Neural Networks for multi-class classification today. I'll cover the basics in this entry, and neural network training in a future note. The first question you might have is why you would choose neural network models instead of traditional models for example, logistic regression. It's because neural networks do perform better than traditional models as they learn their own features. Face detection is a common example with earlier layers for differentiating edges, middle layers for face elements and shapes, and overall faces in later layers. Further, performance improves especially with greater volumes of data, which in today's world, we markedly do not have a shortage of. Traditional models instead would have plateau effects with performance even with increasing data. 

This is a visual of a neural network:
![[Pasted image 20261011213349.png|309]]
- You have an input layer and then an output layer, and layers in the middle which are referred to as hidden layers. Note: when we discuss the amount of layers, we refer to the total amount of layers minus the initial input layer.
- You can specify amount of 'hidden layers' and this is something you would tune as well as number of neurons within each layer
- Each neuron has an activation function e.g. sigmoid, ReLU
- The activations from the previous layer flow into each neuron. This is where matrix multiplications of the weights with the activations/or input layer is computed, and the bias is added. This is then transformed by the activation function to make the activation value that will compose the activation-vector, that is forward propagated to the next layer
- Why do we have activation functions? This is to [capture nonlinearities](https://developers.google.com/machine-learning/crash-course/neural-networks/activation-functions) between features and the label in the target problem you are modelling. Adding more layers will not help unless you have non-linear activation functions as the neural network would only be learning to model linear patterns. The ReLU activation function for instance is not linear and it returns anything < 0 as 0 and if anything greater than or equal to 0, the original input value. It's commonly used within hidden layer neurons.
![[Pasted image 20261011214837.png|245]]

- With multi-class classification, the total amount of neurons that will be composing the output layer will correspond to the number of classes. For example, if 10 classes, there will be 10 neurons within the final output layer (and if using Softmax activation function), these outputs are the probabilities for each class summing to 1. `,we=`---
date: 2026-10-21
tags:
  - machine-learning
  - neural-networks
---
![[Pasted image 20261021211749.png|344]]

Apologies for the longer than usual absence. Had a very fun weekend away from technology (cottage trip) and then immediately entered a very busy week of work! I am a little busy but wanted to revise code for neural network using TensorFlow. Maybe one day I'll attempt to code this from scratch! 

Above, I’m creating a model with 3 layers of 25, 15, and 1 unit/neuron. Each neuron uses a sigmoid activation, the same function used in logistic regression, so every neuron outputs a value between 0 and 1, a measure to how strongly it’s 'activating.' The final single neuron gives the probability that y = 1, which means this is a binary classifier.

The model is made with Sequential. Compile then decides how it learns. You have the loss function (binary cross-entropy) and the optimizer (Adam, with a learning rate of 0.001)

What’s interesting is that the actual learning, i.e. backpropagation, happens behind the scenes in Fit. Here it fits to X and y for 20 epochs, where one epoch is a full pass through the data.`,be=`---
date: 2026-11-17
tags:
  - aws-exam
---
Sometimes I have to use public and private keys in my web applications and I had been blindly following AI prompts for doing this but a few days ago, I figured this out the whole rigamarole of ***why*** while revising the encryption section for the ... you guessed it ... pending AWS exam. 

Using a combination of public and private keys is an asymmetric method of encryption. Using only a single key is the symmetric method and the same key is used for encrypting and decrypting. 

Public keys can be shared and private keys are secret. The way that it works if your website is connected to a database for retrieving user account information - is that before database is stored, it's encrypted with the public key. Then in the server, that's where the private key lives (in config/env). When a user needs data, the server uses the private key to decrypt and then send it back to the browser. 

`,ve=`---
date: 2026-11-12
tags:
  - aws-exam
---
I've solved algorithm problems with queues before, but today is the first time I've learned how these are actually implemented in AWS infrastructure. Queues are data structures that embody the FIFO philosophy much like the philosophy of real-life queues: first-in-first-out. 

![SpongeBob SquarePants - When Worlds Collide|264](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXuNK9alj96ChDOAzMZlKxFc0DpkN3BEOxlZAjyWzF7w&s=10)

It turns out this data structure is used in AWS SQS (Simple Queue Service). Here, if there are events from Application A that need to go to Application B, instead of it directly connecting, the items from A can be placed in a SQS. Then Application B will process items from the queue. You might be wondering why?

This type of service is helpful when needing to make sure both applications (especially B) are not over capacity. Application B will only accept items from the queue if it has finished processing it's current events at its own pace. Then it will accept from the queue and this design keeps both applications from being over capacity and no events are lost! Hurrah! 
`,_e=`---
date: 2026-12-14
tags:
  - probability
  - statistics
---
This is a cool paradox - the main idea is that you could have an overall trend that points to the *opposite* way compared to the granular trends you were to see if you were to stratify/slice and dice your data, which pulls in the contrasting direction.

![[Pasted image 20261214165426.png]]

This is an example case I came across from a [Sequoia article](https://articles.sequoiacap.com/metrics-mix-shift ). For instance, if you have a product and at Timepoint 1-> it's daily active users (DAU) could be 10 minutes in US and 5 minutes in ROW. There could be a different share of amount of customers, so 80% of customers are from US and 20% from ROW. Here, time spent per DAU is (0.2 x 5) + (0.8 x 10) = 9 

At Timepoint 2, these DAU times could stay the same but weightage for the countries users are from could change so that ROW has 80% and US has 20%.  
Here, time spent per DAU is (0.8 x 5) + (0.2 x 10) = 6. Although only the weightage of users based on country changed, the metric of average time spent per DAU decreased from 9 to 6. This is referred to a **mix shift.**

Here, the average within each country slice stays the same, but it could be that the average within each country increases but the overall average still drops due to the mix-shift. This phenomenon is **Simpson's paradox.** 

This is not in the case provided, but let's say time spent increases by 1 in each.  If we assume same weightage as in the last example, we get the following calculation metric instead: 
(0.8 x 6) + (0.2 x 11) = 7. 
This time per DAU is still less than before although time spent increases. Fascinating! `,ke=`---
date: 2026-11-10
tags:
  - aws-exam
---
Just finished Sec18 for my AWS exam study which covered CloudFormation. This is basically a document that declaratively lets you provision AWS resources so you don't have to work in the UI. The pros are that you have this code, can version control. 
There's a template you have to follow but there are all of these commands that we have to know for the exam.
!Ref means a reference in your YAML document to resources or parameters that are returned. !FindInMap means you can look up values in a static mapping table which plugs into your template. 
There's !GetAtt which means getting attributes from resources. 
It's a lot ngl and less intuitive than other sections of this course. 

![[Pasted image 20261110224712.png|378]]`,Ie=`---
date: 2026-12-20
tags:
  - models
  - machine-learning
---
I wrote a previous [blog about foundation models](https://joharapurkar.com/daily/from-xgboost-to-foundation-models) on the uprise compared to traditional ML models. I wanted to go into tabular foundation models (TFM) more within this blog. I also did a tiny experiment towards the end so keep reading till the end! 

As industry/enterprise stores a lot of data in structured tables, these models should be super useful. Some benchmarks already showing it's better than tree based models such as XGBoost e.g. The [TabArena Leaderboard ](https://huggingface.co/spaces/TabArena/leaderboard?__theme=system&entrants=open) shows this -> 
![[Pasted image 20261220205558.png|533]]

TFM's are models akin to LLM's but built for working with structured data such as in tables. 

The way these models have been built is actually with synthetic data with structural causal models (SCM) behind the scenes. It's a cool case for synthetic data being used where you can use models to develop data to model different relationships, with missing data, noise in data, etc. This all means you can actually engineer what data relationships is taught to the model. Further we can be more certain that when a TFM does well, it's not because it has seen the data before i.e. not in-sample data, and therefore our metrics will be more trustable. Right now we have just tabular foundation models being released by labs, but I think a cool area of exploration could be domain specific tabular foundation models. 
![[Pasted image 20261220201215.png|597]]
When you are working with these models, you have your trained and test rows provided as a prompt. The training data is going through the attention-stages which enables the model to develops row-embeddings. The final transformer will then compare the test row's embedding with the test rows and use that to predict the label. There is no gradient changes - this is just in-context learning!

What's cool is that behind the scenes, the model is developing the embeddings based on attention from both rows and columns.  This is different than just copying from a table and inserting as context into a LLM. 

**Experiment Results**
Now the fun part! Here's the experiment I plugged earlier. I was curious as to the results of a TFM versus a trained model so I found a clinical trial dataset called TrialBench that has already been processed for modeling e.g. authors have drop columns, done train/test split, etc. One of the datasets is on clinical trial reasons for stopping i.e. success, poor enrollment, safety and efficacy issues, other reasons. 

I did a teensy tiny test to compare between XGBoost and TabFM with the original dataset provided by study authors. I didn't do any further modifications just so I can compare results with the original model. It's interesting that AUC/F1 scores overall were higher for TabFM compared to the XGBoost/models chosen by the paper. Maybe scores would be higher if additional feature engineering (definitely recommended even with using TFM!) was implemented or dimensionality reduction to reduce features, etc but these are promising signs. I suspect TFM's will be on the rise in usage from now on. 

| Phase | Paper F1 | XGBoost F1 | TabFM F1    | Paper AUC | XGBoost AUC | TabFM AUC   | Paper accuracy | XGBoost accuracy | TabFM accuracy |
| ----- | -------- | ---------- | ----------- | --------- | ----------- | ----------- | -------------- | ---------------- | -------------- |
| 1     | 0.203    | 0.339      | ==🟡0.341== | 0.560     | 0.644       | ==🟡0.677== | ==🟡0.616==    | 0.476            | 0.420          |
| 2     | 0.151    | 0.394      | ==🟡0.416== | 0.563     | 0.660       | ==🟡0.702== | 0.431          | 0.463            | ==🟡0.470==    |
| 3     | 0.197    | 0.406      | ==🟡0.445== | 0.558     | 0.677       | ==🟡0.725== | 0.452          | 0.508            | ==🟡0.515==    |
| 4     | 0.169    | 0.280      | ==🟡0.296== | 0.471     | 0.552       | ==🟡0.594== | 0.433          | ==🟡0.488==      | 0.444          |
- Accuracy = right labels being predicted
- F1 = precision + recall harmonious mean
- AUC = area under curve for ROC curve which plots True Positive Rate x False Positive Rate. 


References:
https://research.google/blog/introducing-tabfm-a-zero-shot-foundation-model-for-tabular-data/
https://www.nature.com/articles/s41597-025-05680-8
`,xe=`---
date: 2026-09-27
tags:
  - tools
---
Had a fun and relaxing weekend! Did not get to go textbook-heavy but on Sunday night, I thought I would watch some videos on Docker/containers to improve my understanding of this area. 
As a DS, all I previously knew is that Docker allows applications to be run in the same way regardless of machine/system being used. Came across this funny slide hehe in one of the videos I [watched](https://www.youtube.com/watch?v=DQdB7wFEygo)
![[Pasted image 20260927232447.png|411]]

Now I understand the reason Docker is useful is because it combines
1) image - which contains the code, runtimes, tools/instructions, library, configs etc. to run it 
2) containers - running instance of the image 

With one image, many containers can be made so the same code can be run in identical ways on any machine. Next steps will involve implementing for personal projects. `,Te=`---
date: 2026-12-23
tags:
  - neural-networks
---
It's the holiday break and I have a bunch of cool ambitious learning-projects I finally have time to pursue (rn I have that feeling you have after uni/high-school exams where you feel that time is limitless, you can accomplish virtually anything). I'll be sharing those projects + associated blogs in the coming days. But for today I have a fun log! 

Have you ever been curious on exactly what information a neuron stores. I remember a classic textbook example for vision models from classes is that earlier layers store smaller features i.e. nose, eyes and latter layers would store more complicated patterns i.e. facial patterns. But I was always curious on what information large language models store specifically in their neurons and could we find that out? 

Turns out there's this [cool blog a few days ago answering this question ](https://transformer-circuits.pub/2026/birthyears/index.html)but specifically to predict which neuron is storing a person's birth-year. Now that we can have auto-research and enable agentic loops, this means we can perform experiments in parallel to understand exactly how much neurons are needed to store specific details. 

![[Pasted image 20261223232115.png]]

- The team used the Nemotron 3 Ultra - a 550B parameter mixture-of-experts model
- To identify, the team performed ablation studies where they removed all the neurons in the identified layer and then re-switched on a single neuron one by one 
	- The layer identified is one of the latter layers i.e. after 34-42
- For famous people, a single neuron coming back resulted in the reversal of the drop of 80% of log-odds of predicting birth-years about 50% of the time
- For non-famous/obscure people, turns out there's not enough neurons for non-famous people so that means we have to share neurons with others. This is a cool efficiency workaround 
	- if quantized architectures are more efficient, this means more obscure facts/people may be forgotten?

I'm enjoying how we're getting answers to these whimsical + interesting questions now with AI capability improvements in the last few years. `,Ae="/assets/C115D99F-F0E1-4F7F-A4D9-D96EAB3A9B7E_1_201_a-BncNMoxS.webp",Pe="/assets/Pasted%20image%2020260924191300-DEUuIQbG.webp",Se="/assets/Pasted%20image%2020260925014557-MRPlskpx.webp",De="/assets/Pasted%20image%2020260927232447-Cn_rue6I.webp",je="/assets/Pasted%20image%2020261007205245-BVMDblL7.webp",Le="/assets/Pasted%20image%2020261007205532-Dyq6xOKM.webp",Ce="/assets/Pasted%20image%2020261007205955-tozaL1Ic.webp",Me="/assets/Pasted%20image%2020261007210256-CEIgetVY.webp",Fe="/assets/Pasted%20image%2020261010221214-RBCnUAcG.webp",qe="/assets/Pasted%20image%2020261010221801--S4qmuCl.webp",Be="/assets/Pasted%20image%2020261010222627-BqqGPLlw.webp",We="/assets/Pasted%20image%2020261011213349-Bc5rDfvW.webp",Ne="/assets/Pasted%20image%2020261011214837-CYAyvsUU.webp",ze="/assets/Pasted%20image%2020261021211749-DPr_aP8T.webp",Ee="/assets/Pasted%20image%2020261026202606-fujYf4u1.webp",Oe="/assets/Pasted%20image%2020261026203927-Cs3xN9Ig.webp",Re="/assets/Pasted%20image%2020261031221025-4X2sO6Fw.webp",He="/assets/Pasted%20image%2020261103200303-U4a-RjgN.webp",Ue="/assets/Pasted%20image%2020261104105551-9WZ-6hn6.webp",Ge="/assets/Pasted%20image%2020261104112037-C5tIhP14.webp",Ye="/assets/Pasted%20image%2020261105101914-p1v5JKg6.webp",Xe="/assets/Pasted%20image%2020261105212516-2l8nH3-S.webp",$e="/assets/Pasted%20image%2020261107222406-D86Nh-E3.webp",Qe="/assets/Pasted%20image%2020261108222635-DPjUR6KU.webp",Ve="/assets/Pasted%20image%2020261110224712-CEXCAIbs.webp",Ke="/assets/Pasted%20image%2020261111205545-BBYBZ1R-.webp",Ze="/assets/Pasted%20image%2020261114200743-BUjB-Apc.webp",Je="/assets/Pasted%20image%2020261125094007-OhQyQfBF.webp",et="/assets/Pasted%20image%2020261125095434-D8BwK6z_.webp",tt="/assets/Pasted%20image%2020261126223200-BmopxMj1.webp",at="/assets/Pasted%20image%2020261126223645-CKMs3QtV.webp",nt="/assets/Pasted%20image%2020261127185946-CstG-SlE.webp",ot="/assets/Pasted%20image%2020261129184629-BDaJqz73.webp",st="/assets/Pasted%20image%2020261129185603-CxfPk2Tk.webp",it="/assets/Pasted%20image%2020261129185958-B3iaqD0h.webp",rt="/assets/Pasted%20image%2020261129190628-CEVUMfTw.webp",lt="/assets/Pasted%20image%2020261129190848-CaQtSFig.webp",ht="/assets/Pasted%20image%2020261203221606-D8yn_L_X.webp",dt="/assets/Pasted%20image%2020261203221633-BGEY4Iq_.webp",ct="/assets/Pasted%20image%2020261203222416-CMO1SpSb.webp",ut="/assets/Pasted%20image%2020261204210129-VIiL0UMO.webp",mt="/assets/Pasted%20image%2020261204210316%201-CKmf6tAr.webp",gt="/assets/Pasted%20image%2020261204211158-A6PrLxnM.webp",pt="/assets/Pasted%20image%2020261205224701-_SQMINap.webp",yt="/assets/Pasted%20image%2020261214165426-D6f7ZHxO.webp",ft="/assets/Pasted%20image%2020261216154518-D7HaSnJn.webp",wt="/assets/Pasted%20image%2020261220201215-DLB21x2B.webp",bt="/assets/Pasted%20image%2020261220205558-D2oOLHu9.webp",vt="/assets/Pasted%20image%2020261223232115-BD1lSrrU.webp",_t="2026-11-20",kt="2026-11-15",It={"AWS exam prep":"2026-11-02","Freehand - Agent Harness paper":"2026-12-03","Happy Diwali!":"2026-11-08","LEGB scoping rules":"2026-11-01","S3 Storage":"2026-11-05","The Bitter Lesson":"2026-12-08","agent systems":"2026-11-27","agentic evals are not an afterthought":"2026-11-05","ai spending and diffusion":"2026-11-11","algorithm challenges":"2026-09-25","call me for your architecture diagram interpretation needs":"2026-11-04","data informs beliefs, beliefs do not inform data":"2026-10-03","data systems":"2026-11-07","design patterns for agent systems":"2026-11-29","developer exam takeaways":"2026-11-25","docker concepts":"2026-10-31",ec2:_t,"elastic container service summary":"2026-11-09","error codes":"2026-11-14","execution in age of ai":"2026-12-04","first entry! linear regression from scratch":"2026-09-24","from XGBoost to foundation models":"2026-12-16","how the internet mafia works":"2026-11-03",idempotency:kt,"lambda functions":"2026-11-13","lightweight harnesses might be it guys":"2026-12-05","logistic regression from scratch":"2026-10-10","logistic regression learnings and probabilities":"2026-09-25","logistic regression learnings":"2026-09-28","logistic regression revision":"2026-10-07","memory with agents in Smallville":"2026-11-26","multiclass neural networks":"2026-10-23","neural net training":"2026-10-22","neural nets review":"2026-10-10","neural nets with Tensorflow":"2026-10-19","public and private keys":"2026-11-17","queues!":"2026-11-12","simpson's paradox":"2026-12-14","so many commands":"2026-11-10","tabular foundation models":"2026-12-19","what does Docker do?":"2026-09-27","what information does a neuron store?":"2026-12-23"},P=t=>t.trim().replace(/^["']|["']$/g,"");function xt(t){const a=t.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);if(!a)return{data:{},body:t};const o={};let s=null;for(const i of a[1].split(/\r?\n/)){const d=i.match(/^\s+-\s*(.*)$/);if(d&&s){Array.isArray(o[s])||(o[s]=[]),o[s].push(P(d[1]));continue}const l=i.match(/^([\w-]+):\s*(.*)$/);if(!l)continue;s=l[1];const c=l[2].trim();o[s]=c.startsWith("[")&&c.endsWith("]")?c.slice(1,-1).split(",").map(P).filter(Boolean):P(c)}return{data:o,body:t.slice(a[0].length)}}function Tt(t,a){return t.replace(/%%[\s\S]*?%%/g,"").replace(/!\[\[([^\]|#]+\.(?:png|jpe?g|gif|webp|svg))(?:\|(\d+)(?:x\d+)?)?\]\]/gi,a).replace(/!\[\[[^\]]*\]\]/g,"").replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?\|([^\]]+)\]\]/g,"$2").replace(/\[\[([^\]|#]+)(?:#[^\]]*)?\]\]/g,"$1").replace(/^((?:>[ \t]*)+)\[![\w-]+\][+-]?[ \t]*(.*)\n?/gm,(o,s,i)=>i.trim()?`${s}**${i.trim()}**
`:"").replace(/^## Notes\s*$/m,"").trim()}const At=/^(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\1[ \t]*$|`[^`\n]+`/gm,Pt=/(\d+)/g;function St(t,a){const o=[],s=t.replace(At,d=>`${o.push(d)-1}`);return a(s,d=>d.replace(Pt,(l,c)=>o[c]))}const Dt=/^\d{4}-\d{2}-\d{2}$/,jt=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"note";function Lt(t,a,o=()=>""){const s=t.replace(/\.md$/,"").replace(/__QMARK__/g,"?").replace(/__HASH__/g,"#"),{data:i,body:d}=xt(a);let l=i.title;const c=St(d,(g,p)=>{let m=Tt(g,o);const y=m.match(/^# (.+)$/m);return!l&&y&&(l=p(y[1].trim()),m=m.replace(y[0],"").trim()),p(m)});return!l&&!Dt.test(s)&&(l=s),{name:s,slug:jt(s),data:i,title:l,content:c}}const Ct=Object.assign({"../content/daily/AWS exam prep.md":N,"../content/daily/Freehand - Agent Harness paper.md":z,"../content/daily/Happy Diwali!.md":E,"../content/daily/LEGB scoping rules.md":O,"../content/daily/S3 Storage.md":R,"../content/daily/The Bitter Lesson.md":H,"../content/daily/agent systems.md":U,"../content/daily/agentic evals are not an afterthought.md":G,"../content/daily/ai spending and diffusion.md":Y,"../content/daily/algorithm challenges.md":X,"../content/daily/call me for your architecture diagram interpretation needs.md":$,"../content/daily/data informs beliefs, beliefs do not inform data.md":Q,"../content/daily/data systems.md":V,"../content/daily/design patterns for agent systems.md":K,"../content/daily/developer exam takeaways.md":Z,"../content/daily/docker concepts.md":J,"../content/daily/ec2.md":ee,"../content/daily/elastic container service summary.md":te,"../content/daily/error codes.md":ae,"../content/daily/execution in age of ai.md":ne,"../content/daily/first entry! linear regression from scratch.md":oe,"../content/daily/from XGBoost to foundation models.md":se,"../content/daily/how the internet mafia works.md":ie,"../content/daily/idempotency.md":re,"../content/daily/lambda functions.md":le,"../content/daily/lightweight harnesses might be it guys.md":he,"../content/daily/logistic regression from scratch.md":de,"../content/daily/logistic regression learnings and probabilities.md":ce,"../content/daily/logistic regression learnings.md":ue,"../content/daily/logistic regression revision.md":me,"../content/daily/memory with agents in Smallville.md":ge,"../content/daily/multiclass neural networks.md":pe,"../content/daily/neural net training.md":ye,"../content/daily/neural nets review.md":fe,"../content/daily/neural nets with Tensorflow.md":we,"../content/daily/public and private keys.md":be,"../content/daily/queues!.md":ve,"../content/daily/simpson's paradox.md":_e,"../content/daily/so many commands.md":ke,"../content/daily/tabular foundation models.md":Ie,"../content/daily/what does Docker do__QMARK__.md":xe,"../content/daily/what information does a neuron store__QMARK__.md":Te}),Mt=Object.assign({"../content/daily/media/C115D99F-F0E1-4F7F-A4D9-D96EAB3A9B7E_1_201_a.webp":Ae,"../content/daily/media/Pasted image 20260924191300.webp":Pe,"../content/daily/media/Pasted image 20260925014557.webp":Se,"../content/daily/media/Pasted image 20260927232447.webp":De,"../content/daily/media/Pasted image 20261007205245.webp":je,"../content/daily/media/Pasted image 20261007205532.webp":Le,"../content/daily/media/Pasted image 20261007205955.webp":Ce,"../content/daily/media/Pasted image 20261007210256.webp":Me,"../content/daily/media/Pasted image 20261010221214.webp":Fe,"../content/daily/media/Pasted image 20261010221801.webp":qe,"../content/daily/media/Pasted image 20261010222627.webp":Be,"../content/daily/media/Pasted image 20261011213349.webp":We,"../content/daily/media/Pasted image 20261011214837.webp":Ne,"../content/daily/media/Pasted image 20261021211749.webp":ze,"../content/daily/media/Pasted image 20261026202606.webp":Ee,"../content/daily/media/Pasted image 20261026203927.webp":Oe,"../content/daily/media/Pasted image 20261031221025.webp":Re,"../content/daily/media/Pasted image 20261103200303.webp":He,"../content/daily/media/Pasted image 20261104105551.webp":Ue,"../content/daily/media/Pasted image 20261104112037.webp":Ge,"../content/daily/media/Pasted image 20261105101914.webp":Ye,"../content/daily/media/Pasted image 20261105212516.webp":Xe,"../content/daily/media/Pasted image 20261107222406.webp":$e,"../content/daily/media/Pasted image 20261108222635.webp":Qe,"../content/daily/media/Pasted image 20261110224712.webp":Ve,"../content/daily/media/Pasted image 20261111205545.webp":Ke,"../content/daily/media/Pasted image 20261114200743.webp":Ze,"../content/daily/media/Pasted image 20261125094007.webp":Je,"../content/daily/media/Pasted image 20261125095434.webp":et,"../content/daily/media/Pasted image 20261126223200.webp":tt,"../content/daily/media/Pasted image 20261126223645.webp":at,"../content/daily/media/Pasted image 20261127185946.webp":nt,"../content/daily/media/Pasted image 20261129184629.webp":ot,"../content/daily/media/Pasted image 20261129185603.webp":st,"../content/daily/media/Pasted image 20261129185958.webp":it,"../content/daily/media/Pasted image 20261129190628.webp":rt,"../content/daily/media/Pasted image 20261129190848.webp":lt,"../content/daily/media/Pasted image 20261203221606.webp":ht,"../content/daily/media/Pasted image 20261203221633.webp":dt,"../content/daily/media/Pasted image 20261203222416.webp":ct,"../content/daily/media/Pasted image 20261204210129.webp":ut,"../content/daily/media/Pasted image 20261204210316 1.webp":mt,"../content/daily/media/Pasted image 20261204211158.webp":gt,"../content/daily/media/Pasted image 20261205224701.webp":pt,"../content/daily/media/Pasted image 20261214165426.webp":yt,"../content/daily/media/Pasted image 20261216154518.webp":ft,"../content/daily/media/Pasted image 20261220201215.webp":wt,"../content/daily/media/Pasted image 20261220205558.webp":bt,"../content/daily/media/Pasted image 20261223232115.webp":vt}),Ft=Object.values([It])[0]||{},j=Object.fromEntries(Object.entries(Mt).map(([t,a])=>[t.split("/").pop(),a]));function qt(t,a,o){const s=a.split("/").pop(),i=j[s]||j[s.replace(/\.[^.]+$/,".webp")];return i?`![${s}](<${i}>${o?` "${o}"`:""})`:""}function Bt(t,a){const o=t.match(/\d{4}-\d{2}-\d{2}/),s=o?o[0]:a.date||a.created||Ft[t]||"",i=new Date(`${String(s).slice(0,10)}T12:00:00`);return isNaN(i)?null:i}const w=Object.entries(Ct).map(([t,a])=>{const{name:o,slug:s,data:i,title:d,content:l}=Lt(t.split("/").pop(),a,qt),c=Bt(o,i),g=(Array.isArray(i.tags)?i.tags:i.tags?[i.tags]:[]).map(m=>m.replace(/^#/,"")).filter(m=>m&&m!=="daily"),p=l.split(/\s+/).filter(Boolean).length;return{slug:s,title:d||(c?c.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"}).toLowerCase():s),date:c,tags:g,content:l,minutes:Math.max(1,Math.round(p/200))}}).filter(t=>t.content).sort((t,a)=>(a.date||0)-(t.date||0)),Wt=1440*60*1e3,Nt=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"],x=t=>{const a=new Date(t);return a.setHours(12,0,0,0),a},S=(t,a)=>x(new Date(t.getTime()+a*Wt)),I=t=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`,zt=t=>t.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}).toLowerCase();function Et(t){const a=x(new Date(t,0,1)),o=x(new Date(t,11,31)),s=S(a,-a.getDay()),i=[],d=[];for(let l=0,c=s;c<=o;l+=1,c=S(c,7)){const g=Array.from({length:7},(m,y)=>S(c,y));i.push(g);const p=g.find(m=>m.getDate()===1&&m.getFullYear()===t);p&&d.push({week:l,label:Nt[p.getMonth()]})}return{weeks:i,monthLabels:d}}const Ot=({notes:t})=>{const a=t.filter(h=>h.date),o=x(new Date),s=f.useMemo(()=>new Map(a.map(h=>[I(h.date),h])),[t]),i=a.length?x(new Date(Math.min(...a.map(h=>h.date)))):o,d=[];for(let h=o.getFullYear();h>=i.getFullYear();h-=1)d.push(h);const[l,c]=f.useState(d[0]),{weeks:g,monthLabels:p}=f.useMemo(()=>Et(l),[l]),[m,y]=f.useState(null),b=f.useRef(null);return f.useEffect(()=>{b.current&&(b.current.scrollLeft=l===o.getFullYear()?b.current.scrollWidth:0)},[l]),a.length===0?null:e.jsxs("section",{className:"cal","aria-label":"Writing calendar",children:[d.length>1&&e.jsx("div",{className:"cal-years",role:"group","aria-label":"Year",children:d.map(h=>e.jsx("button",{type:"button","aria-pressed":h===l,onClick:()=>c(h),children:h},h))}),e.jsxs("div",{className:"cal-card",children:[e.jsx("div",{className:"cal-scroll",ref:b,children:e.jsxs("div",{className:"cal-grid",style:{gridTemplateColumns:`repeat(${g.length}, var(--cal-box))`},children:[p.map(h=>e.jsx("span",{className:"cal-month",style:{gridColumn:h.week+1,gridRow:1},children:h.label},h.label)),g.flatMap((h,v)=>h.map(n=>{if(n.getFullYear()!==l)return null;const u=I(n),r=s.get(u),_={gridColumn:v+1,gridRow:n.getDay()+2},D={className:"cal-day","data-future":n>o,"data-today":u===I(o),style:_};if(!r)return e.jsx("span",{...D},u);const T=`${zt(n)} · ${r.title}`;return e.jsx(k,{to:`/daily/${r.slug}`,...D,"data-filled":!0,"aria-label":T,title:T,onMouseEnter:()=>y(T),onMouseLeave:()=>y(null),onFocus:()=>y(T),onBlur:()=>y(null)},u)})),i.getFullYear()===l&&e.jsx("span",{className:"cal-started",style:{gridColumn:g.findIndex(h=>h.some(v=>I(v)===I(i)))+1,gridRow:9},children:"↑ started"})]})}),e.jsx("p",{className:"cal-hover","aria-live":"polite",children:m||" "})]})]})},Rt=f.lazy(()=>q(()=>import("./NoteMarkdown-dQ_ETHgt.js"),__vite__mapDeps([0,1]))),C=t=>t?t.toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}).toLowerCase():"",A=t=>t?t.toLocaleDateString("en-US",{month:"long",year:"numeric"}).toLowerCase():"undated";function M({tags:t}){return t.length===0?null:e.jsx("span",{className:"daily-tags",children:t.map(a=>e.jsxs("span",{children:["#",a]},a))})}function F({note:t}){return e.jsx("div",{className:"daily-body",children:e.jsx(f.Suspense,{fallback:e.jsx("p",{className:"daily-loading",children:"loading…"}),children:e.jsx(Rt,{content:t.content})})})}function Ht({slug:t}){const a=w.findIndex(d=>d.slug===t),o=w[a];L(o?o.title:"Daily logs");const s=w[a-1],i=w[a+1];return e.jsxs("main",{children:[e.jsxs("p",{className:"daily-byline",children:[e.jsx(k,{to:"/daily",children:"papiha joharapurkar"}),e.jsx("span",{"aria-hidden":"true",children:" / "}),e.jsx(k,{to:"/daily",children:"daily logs"})]}),o?e.jsxs("article",{children:[e.jsxs("p",{className:"daily-date",children:[C(o.date)," · ",o.minutes," min"]}),e.jsx("h1",{className:"daily-single-title",children:o.title}),e.jsx(M,{tags:o.tags}),e.jsx(F,{note:o}),e.jsxs("nav",{className:"daily-pager","aria-label":"More notes",children:[i?e.jsxs(k,{to:`/daily/${i.slug}`,children:["← ",i.title]}):e.jsx("span",{}),s&&e.jsxs(k,{to:`/daily/${s.slug}`,children:[s.title," →"]})]})]}):e.jsx("p",{children:"This note isn't published."})]})}const Xt=()=>{const{slug:t}=B();L(t?null:"Daily logs");const[a,o]=f.useState("all"),[s,i]=f.useState(!1),[d,l]=f.useState(()=>new Set),c=n=>l(u=>{const r=new Set(u);return r.has(n)?r.delete(n):r.add(n),r}),[g,p]=f.useState(()=>new Set([A(new Date)])),m=n=>p(u=>{const r=new Set(u);return r.has(n)?r.delete(n):r.add(n),r}),y=n=>{o(n),p(n==="all"?new Set([A(new Date)]):new Set(w.filter(u=>u.tags.includes(n)).map(u=>A(u.date))))};if(t)return e.jsx(Ht,{slug:t});const b=["all",...new Set(w.flatMap(n=>n.tags))],h=w.filter(n=>a==="all"||n.tags.includes(a)),v=[];return h.forEach(n=>{const u=A(n.date),r=v.find(_=>_.label===u);r?r.notes.push(n):v.push({label:u,notes:[n]})}),e.jsxs("main",{children:[e.jsx(W,{subtitle:"Daily logs about what I'm learning"}),w.length===0?e.jsx("p",{className:"daily-empty",children:"No notes yet. Check back soon."}):e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"daily-intro",children:"I try to write a few days a week. Some days I revisit fundamentals. Other days I dig into what I'm learning for work or topics I'm exploring for myself."}),e.jsx(Ot,{notes:w}),b.length>1&&e.jsxs("div",{className:"daily-filters-wrap",children:[e.jsx("div",{id:"daily-filters",className:"daily-filters","data-expanded":s,role:"group","aria-label":"Filter by tag",children:b.map(n=>e.jsxs("button",{type:"button","aria-pressed":a===n,onClick:()=>y(n),children:["#",n," ",e.jsx("span",{className:"daily-count",children:n==="all"?w.length:w.filter(u=>u.tags.includes(n)).length})]},n))}),e.jsx("button",{type:"button",className:"daily-filters-more","aria-expanded":s,"aria-controls":"daily-filters",onClick:()=>i(n=>!n),children:s?"show fewer tags ▴":"show all tags ▾"})]}),v.map(n=>{const u=g.has(n.label);return e.jsxs("section",{children:[e.jsx("h2",{className:"daily-month",children:e.jsxs("button",{type:"button",className:"daily-month-toggle","aria-expanded":u,onClick:()=>m(n.label),children:[e.jsx("span",{className:"daily-month-caret","aria-hidden":"true",children:"▾"}),n.label,e.jsx("span",{className:"daily-month-count",children:n.notes.length})]})}),u&&e.jsx("ul",{className:"daily-entries",children:n.notes.map(r=>{const _=d.has(r.slug);return e.jsxs("li",{className:"daily-entry","data-open":_,children:[e.jsxs("div",{className:"daily-row",children:[e.jsxs("button",{type:"button",className:"daily-toggle","aria-expanded":_,onClick:()=>c(r.slug),children:[e.jsx("span",{className:"daily-date",children:C(r.date)}),e.jsxs("span",{className:"daily-heading",children:[e.jsx("span",{className:"daily-title",children:r.title}),e.jsx(M,{tags:r.tags})]}),e.jsxs("span",{className:"daily-meta",children:[r.minutes," min"]})]}),e.jsx(k,{to:`/daily/${r.slug}`,className:"daily-open","aria-label":`Open ${r.title} on its own page`,children:"open ↗"})]}),_&&e.jsx(F,{note:r})]},r.slug)})})]},n.label)})]})]})};export{Xt as default};
