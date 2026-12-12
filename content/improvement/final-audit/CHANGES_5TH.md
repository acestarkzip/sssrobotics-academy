# 5차 수정 문항 목록

정답 글자와 ID는 모두 그대로입니다. '유형'은 무엇을 고쳤는지입니다.

| ID | 유형 | 수정 전 줄기(앞부분) | 수정 후 줄기(앞부분) |
|---|---|---|---|
| QM-03-005 | 코드 출력 → 산문 상황형 | robot.usda has /Robot with 'rel tool = </Tools/Gripper>' (outside /Robot) and 'r | robot.usda defines /Robot with a relationship 'tool' targeting /Tools/Gripper (o |
| QM-03-011 | 코드 출력 → 산문 상황형 | What does this code print? | A script applies the multiple-apply schema CollectionAPI to /Cell with the insta |
| QM-03-012 | 코드 출력 → 산문 상황형 | The stage's interpolation type is set to Held. What does this code print? | The stage's interpolation mode is set to held. An attribute has samples 0.0 at t |
| QM-03-013 | 코드 출력 → 산문 상황형 | One attribute has a default value of 7.0 and time samples {0: 1.0, 10: 3.0}. Wha | One attribute has a default value of 7.0 and time samples {0: 1.0, 10: 3.0}. Wha |
| QM-03-016 | 오답 교체 | A shot references robot.usda. Inside robot.usda, /Robot has a 'gripper' variant  | A shot references robot.usda. Inside robot.usda, /Robot has a 'gripper' variant  |
| QM-03-018 | 코드 출력 → 산문 상황형 | /Q inherits the class /_C, which sets x = 5.0. /Q also has a loaded payload whos | /Q inherits the class /_C, which sets x = 5.0. /Q also has a loaded payload whos |
| QM-03-021 | 코드 출력 → 산문 상황형 | The stage is opened with LoadNone, and /Cell/Line has a payload to a layer conta | The stage is opened with nothing loaded, and /Cell/Line has a payload to a layer |
| QM-03-027 | API 이름 → 개념형 | Which Python call tells you whether an attribute's value comes from its default, | While debugging, what tells you whether an attribute's value comes from its defa |
| QM-03-028 | API 표현 제거(줄기) | You authored a new color on /Cell/Robot_05 in your layer, which participates in  | You authored a new color on /Cell/Robot_05 in your layer, which participates in  |
| QM-03-029 | 코드 출력 → 산문 상황형 | shot.usda has subLayers = [fix.usda, base.usda], and both set /R.speed (fix 2.0, | shot.usda has subLayers = [fix.usda, base.usda], and both set /R.speed (fix 2.0, |
| QM-03-035 | 오답 교체 | What is a pinned reference? | What is a pinned reference? |
| QM-03-036 | 오답 교체 | A delivery manifest pinned every layer version but did not list textures. A mont | A delivery manifest pinned every layer version but did not list textures. A mont |
| QM-03-050 | 오답 교체 | A robot model is exchanged for a physics simulation consumer. Which acceptance c | A robot model is exchanged for a physics simulation consumer. Which acceptance c |
| QM-03-051 | API 이름 → 개념형 | Which schema is designed for millions of simple copies, such as bolts or trees,  | A warehouse scene needs two million identical bolts, each needing only its own p |
| QM-03-052 | 코드 출력 → 산문 상황형 | Four racks reference the same rack asset and are all instanceable. Rack_3 select | Four racks reference the same rack asset and are all marked instanceable. Rack_3 |
| QM-04-011 | 코드 출력 → 산문 상황형 | A string attribute has time samples {0: "open", 10: "closed"}. What does this co | A string attribute has time samples {0: "open", 10: "closed"}. What values are r |
| QM-04-012 | 코드 출력 → 산문 상황형 | shot.usda has subLayers = [strong.usda, weak.usda]. strong.usda authors /J.angle | shot.usda has subLayers = [strong.usda, weak.usda]. strong.usda authors /J.angle |
| QM-04-020 | 코드 출력 → 산문 상황형 | A shot's /R references asset.usda. In asset.usda, /Robot references part.usda (x | A shot's /R references asset.usda. In asset.usda, /Robot references part.usda (x |
| QM-04-026 | API 이름 → 개념형 | In Python, what lets you author opinions inside a specific variant? | When authoring, how do you make new opinions land inside one specific variant ra |
| QM-04-027 | 코드 출력 → 산문 상황형 | What does this code print? | A robot asset's 'gripper' variant set has 'suction' and 'finger', and the asset  |
| QM-04-029 | 코드 출력 → 산문 상황형 | anim.usda (weaker) authors time samples for /L.intensity; lighting.usda (stronge | anim.usda (weaker) authors time samples for /L.intensity; lighting.usda (stronge |
| QM-04-031 | 오답 교체 | When ordering workstream sublayers in a shot, what should the order express? | When ordering workstream sublayers in a shot, what should the order express? |
| QM-04-036 | 오답 교체 | Your team decides to create a custom schema. Which new responsibility comes with | Your team decides to create a custom schema. Which new responsibility comes with |
| QM-04-051 | 코드 출력 → 산문 상황형 | Two racks reference the same asset and are instanceable. What does this code pri | Two racks reference the same asset and are marked instanceable. Is /W/Rack_0 an  |
| QM-04-055 | 오답 교체 | For long-term data exchange, your team must choose between a vendor-only extensi | For long-term data exchange, your team must choose between a vendor-only extensi |
| QM-05-002 | 오답 교체 | A colleague flattened a shot into one layer to share it. You now need to know wh | A colleague flattened a shot into one layer to share it. You now need to know wh |
| QM-05-003 | 코드 출력 → 산문 상황형 | shot.usda has subLayers = [layout.usda, lighting.usda]. What does this code prin | shot.usda has subLayers = [layout.usda, lighting.usda] and is opened as a stage. |
| QM-05-012 | 코드 출력 → 산문 상황형 | The stage's endTimeCode is 100, but an attribute also has a time sample at 120.  | The stage's end time code is 100, but an attribute has samples 1.0 at time 50 an |
| QM-05-015 | API 표현 제거(줄기) | To 'temporarily hide' a robot, a team authors active = false on it in the shippe | To 'temporarily hide' a robot, a team authors active = false on it in the shippe |
| QM-05-019 | 코드 출력 → 산문 상황형 | The root layer authors /R.speed = 1.0. A script then sets the edit target to the | The root layer authors /R.speed = 1.0. A script then sets the edit target to the |
| QM-05-020 | 코드 출력 → 산문 상황형 | /P inherits a class (x = 4), has a selected variant (x = 6), references an asset | /P inherits a class (x = 4), has a selected variant (x = 6), references an asset |
| QM-05-029 | 코드 출력 → 산문 상황형 | shot.usda has subLayers = [fix.usda, asset.usda]. asset.usda defines /P as an Xf | shot.usda has subLayers = [fix.usda, asset.usda]. asset.usda defines /P as an Xf |
| QM-05-036 | API 표현 제거(줄기) | Before a delivery, UsdUtils.ComputeAllDependencies(shot.usda) reports two unreso | Before a delivery, a dependency scan of shot.usda reports two unresolved paths.  |
| QM-05-041 | 오답 교체 | An asset guideline includes a 'tolerances' section. What belongs there? | An asset guideline includes a 'tolerances' section. What belongs there? |
| QM-05-050 | 오답 교체 | You must evaluate a new DCC tool for your robot pipeline. Which acceptance plan  | You must evaluate a new DCC tool for your robot pipeline. Which acceptance plan  |
| QM-05-051 | 오답 교체 | In OpenUSD data exchange, what does interoperability mean? | In OpenUSD data exchange, what does interoperability mean? |
| QM-05-053 | 코드 출력 → 산문 상황형 | A robot asset has two children, Base and Gripper. Three robots under /Cell refer | A robot asset has two children, Base and Gripper. Three robots under /Cell refer |
| QM-06-002 | API 이름 → 개념형 | Robot_03's paint color comes out blue, but your layer sets red. Which call lists | Robot_03's paint color comes out blue, but your layer sets red. What should you  |
| QM-06-011 | 코드 출력 → 산문 상황형 | What does this code print? | A Sphere prim /Ball gets the RigidBodyAPI schema applied, and no radius is autho |
| QM-06-013 | 코드 출력 → 산문 상황형 | What does this code print? | A token attribute sss:mode has samples "idle" at time 0 and "pick" at time 10. W |
| QM-06-014 | 오답 교체 | A reviewer sets active = false on /Line/Station_2 in a review layer. Later the l | A reviewer sets active = false on /Line/Station_2 in a review layer. Later the l |
| QM-06-019 | 코드 출력 → 산문 상황형 | In this code, /P has a payload whose prim sets x = 4 and specializes /_Base, whi | /P has a payload whose prim sets x = 4, and /P specializes /_Base, which sets x  |
| QM-06-022 | API 표현 제거(줄기) | A script calls Usd.Stage.Open("plant.usd") with no other arguments. The plant ha | A script opens plant.usd without passing any load option. The plant has 40 machi |
| QM-06-025 | 오답 교체 | A lighting script should write into lighting.usda, but its values keep appearing | A lighting script should write into lighting.usda, but its values keep appearing |
| QM-06-027 | 코드 출력 → 산문 상황형 | The asset's default selection for variant set 'load' is 'empty' (mass = 0); 'ful | The asset's default selection for variant set 'load' is 'empty' (mass = 0); 'ful |
| QM-06-029 | API 표현 제거(줄기) | A lighting artist's intensity opinion in light_fix.usda is not visible. GetPrope | A lighting artist's intensity opinion in light_fix.usda is not visible. The attr |
| QM-06-037 | 코드 출력 → 산문 상황형 | cell.usda references ./arm.usda, which has an asset attribute pointing to ./tex/ | cell.usda references ./arm.usda, which has an asset path to ./tex/arm.png. The P |
| QM-06-050 | 오답 교체 | Your downstream teams keep switching variant selections after delivery. Which te | Your downstream teams keep switching variant selections after delivery. Which te |
| QM-06-051 | 코드 출력 → 산문 상황형 | The shot has one sublayer, and /Cell/Gripper references an asset that has a vari | The shot has one sublayer, and /Cell/Gripper references an asset with a variant  |
| QM-07-001 | API 이름 → 개념형 | By default, which prims does stage.Traverse() visit, and in what order? | By default, which prims does a stage traversal visit, and in what order? |
| QM-07-010 | 코드 출력 → 산문 상황형 | What does this code print? | A script applies CollectionAPI to /Rig with the instance name 'camera'. Asked wh |
| QM-07-012 | 코드 출력 → 산문 상황형 | What does this code print? | A belt's sss:speed attribute has samples 1.0 at time 10 and 3.0 at time 30, with |
| QM-07-013 | 코드 출력 → 산문 상황형 | The stronger layer fix.usda authors height time samples {0: 5}; the weaker anim. | The stronger layer fix.usda authors height time samples {0: 5}; the weaker anim. |
| QM-07-020 | 코드 출력 → 산문 상황형 | axis.usda references motor.usda (torque = 10) and also authors torque = 12 itsel | axis.usda references motor.usda (torque = 10) and also authors torque = 12 itsel |
| QM-07-024 | 코드 출력 → 산문 상황형 | /Cell/Press_01 has a payload whose prim contains a child named Frame. What does  | /Cell/Press_01 has a payload whose prim contains a child named Frame. After the  |
| QM-07-028 | API 이름 → 개념형 | During a review you must report, for one attribute, what kind of source produced | During a review you must report, for one attribute, whether its value came from  |
| QM-07-029 | API 표현 제거(줄기) | Robot_09's joint limits are authored inside its payload. A script opens the stag | Robot_09's joint limits are authored inside its payload. A script opens the stag |
| QM-07-041 | 코드 출력 → 산문 상황형 | What does this code print? | A new stage is created and no stage metadata for units or up axis is authored. W |
| QM-07-047 | 오답 교체 | Review teams at two sites keep producing images that cannot be compared. Which a | Review teams at two sites keep producing images that cannot be compared. Which a |
| QM-07-049 | 오답 교체 | Your pipeline stores sss:* custom properties that downstream validators depend o | Your pipeline stores sss:* custom properties that downstream validators depend o |
| QM-07-052 | 코드 출력 → 산문 상황형 | What does this code print? | Rack_A and Rack_B internally reference /Proto (which has a child Bolt) and are m |
| QM-08-002 | 코드 출력 → 산문 상황형 | What does this code print? | A weaker sublayer sets /Robot.speed = 1.0. With the root layer as the edit targe |
| QM-08-010 | 코드 출력 → 산문 상황형 | What does this code print? | A script defines /Part as an Xform, then defines /Part again as a Cube in the sa |
| QM-08-014 | 코드 출력 → 산문 상황형 | What does this code print? | A stage has /Cell, /Cell/Robot and /Cell/Robot/Arm. /Cell/Robot is deactivated a |
| QM-08-032 | 오답 교체 | In a workflow diagram, which items belong in a 'Check' step between producer and | In a workflow diagram, which items belong in a 'Check' step between producer and |
| QM-08-047 | 오답 교체 | Two reviewers use the same renderer, settings, camera and lights. One sees a low | Two reviewers use the same renderer, settings, camera and lights. One sees a low |
| QM-08-048 | 오답 교체 | When evaluating a tool's material compatibility with your USD pipeline, what sho | When evaluating a tool's material compatibility with your USD pipeline, what sho |
| QM-09-002 | 코드 출력 → 산문 상황형 | What does this code print? | A stage defines /World, /World/A, /World/B and /World/A/Child, in that order. In |
| QM-09-003 | 오답 교체 | A script builds prims in an in-memory stage and calls stage.Traverse() right awa | A script builds prims in an in-memory stage and traverses it right away, before  |
| QM-09-004 | 오답 교체 | What does 'uniform' variability on an attribute mean? | What does 'uniform' variability on an attribute mean? |
| QM-09-010 | 코드 출력 → 산문 상황형 | What does this code print? | MaterialBindingAPI is applied to a Mesh prim /Cover. What is the prim type, and  |
| QM-09-013 | API 이름 → 개념형 | A gripper's opening width has time samples {0: 2.0, 10: 4.0} and no default valu | A gripper's opening width has time samples {0: 2.0, 10: 4.0} and no default valu |
| QM-09-024 | API 이름 → 개념형 | A planner opens a 300-robot factory with Usd.Stage.LoadNone to save memory. Whic | A planner opens a 300-robot factory with nothing loaded to save memory. What bri |
| QM-09-031 | 오답 교체 | Before splitting a robot-cell project into layers, which questions must each tea | Before splitting a robot-cell project into layers, which questions must each tea |
| QM-09-037 | API 이름 → 개념형 | Hand-written version manifests keep missing texture files. Which helper collects | Hand-written version manifests keep missing texture files. What should replace t |
| QM-09-047 | 오답 교체 | Two sites render the same robot with the same renderer, camera and lights, but t | Two sites render the same robot with the same renderer, camera and lights, but t |
| QM-10-003 | 코드 출력 → 산문 상황형 | What does this code print? | speed = 1.0 is authored on the root layer. A script switches the edit target to  |
| QM-10-011 | API 이름 → 개념형 | A Cube prim named /Crate has only UsdPhysics.RigidBodyAPI applied. What do HasAP | A Cube prim /Crate has only the physics RigidBodyAPI schema applied. Does it rep |
| QM-10-025 | API 이름 → 개념형 | Which Python call chooses the layer that receives the opinions you author next? | Two departments share a shot. Which setting decides which layer receives the opi |
| QM-10-027 | API 표현 제거(줄기) | In the gripper set, the 'suction' variant defines /Robot/Cup and the 'finger' va | In the gripper set, the 'suction' variant defines /Robot/Cup and the 'finger' va |
| QM-10-029 | API 이름 → 개념형 | You animated a door by authoring time samples on its angle. A validation script  | You animated a door by authoring time samples on its angle. A validation script  |
| QM-10-031 | 오답 교체 | On a workflow diagram, what belongs on the label of an arrow between two steps? | On a workflow diagram, what belongs on the label of an arrow between two steps? |
| QM-10-037 | 오답 교체 | In a multi-team USD pipeline, where do most problems tend to appear? | In a multi-team USD pipeline, where do most problems tend to appear? |
| QM-10-038 | 오답 교체 | A shot relies on a custom schema plugin and a specific renderer. The receiving s | A shot relies on a custom schema plugin and a specific renderer. The receiving s |
| QM-10-039 | 오답 교체 | Which items belong to the 'public structure' section of an asset guideline? | Which items belong to the 'public structure' section of an asset guideline? |
| QM-10-044 | 오답 교체 | A pipeline lead spends weeks maintaining converters between five tools. How shou | A pipeline lead spends weeks maintaining converters between five tools. How shou |
| QM-10-047 | 오답 교체 | Two sites use the same renderer, camera, lights and scene state, yet one site's  | Two sites use the same renderer, camera, lights and scene state, yet one site's  |
| QM-10-048 | 오답 교체 | Two reviewers see the robot framed differently: one wide, one close-up. Renderer | Two reviewers see the robot framed differently: one wide, one close-up. Renderer |
| QM-10-049 | API 이름 → 개념형 | A downstream team must keep switching variants, but you need to merge your team' | A downstream team must keep switching variants, but you need to merge your team' |
| QM-10-052 | 오답 교체 | Why does the two-step exchange pattern keep the faithful step-1 extraction inste | Why does the two-step exchange pattern keep the faithful step-1 extraction inste |
| QM-10-053 | 오답 교체 | 500 instanceable conveyor modules share one prototype. Can each module still be  | 500 instanceable conveyor modules share one prototype. Can each module still be  |
| QM-10-055 | 오답 교체 | A new team member needs the OpenUSD API reference and the specification. Where s | A new team member needs the OpenUSD API reference and the specification. Where s |
| Q-D2-074 | 오답 교체 | An asset defines a 'color' variant set with red, blue and green, but no layer au | An asset defines a 'color' variant set with red, blue and green, but no layer au |
| Q-D3-049 | 오답 교체 | A studio is about to design the layer stack for a new robot-cell pipeline. What  | A studio is about to design the layer stack for a new robot-cell pipeline. What  |
| Q-D3-058 | 오답 교체 | Which of these counts as a proper approval record for a robot asset? | Which of these counts as a proper approval record for a robot asset? |
| Q-D3-069 | 오답 교체 | A new robot asset opens perfectly on its author's workstation, so the author mar | A new robot asset opens perfectly on its author's workstation, so the author mar |
| Q-D4-053 | 오답 교체 | During a remote review, one reviewer sees the robot arm raised while the other s | During a remote review, one reviewer sees the robot arm raised while the other s |
| Q-D4-054 | 오답 교체 | Three sites must produce comparable review images of the same robot cell. What s | Three sites must produce comparable review images of the same robot cell. What s |
| Q-D4-055 | 오답 교체 | Two Hydra-compatible renderers show noticeably different material looks for the  | Two Hydra-compatible renderers show noticeably different material looks for the  |
| Q-D4-059 | 중복 해소(재작성) | In the two-step data exchange pattern, what should the first (extraction) step d | In the two-step data exchange pattern, what does the second (conversion) step do |
| Q-D4-060 | 오답 교체 | The same robot is exchanged for two consumers: a customer visualization review a | The same robot is exchanged for two consumers: a customer visualization review a |
| Q-D4-068 | 오답 교체 | A new trainee asks where to learn OpenUSD beyond vendor marketing. Which set lis | A new trainee asks where to learn OpenUSD beyond vendor marketing. Which set lis |
