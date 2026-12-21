// Dinosaur by Takuto Nakamura (Kyome22), Apache-2.0. See static/assets/dinosaur-NOTICE.txt.
(() => {
  'use strict';
  const stage=document.getElementById('playground'), title=document.getElementById('toptitle');
  const heads=[title.querySelector('h1'),...document.querySelectorAll('main section h2')];
  const find=sel=>stage.querySelector(sel), clock=find('.clock'), line=find('.clock path');
  const bit=find('.bit'), label=find('.value'), rex=find('.rex'), dream=find('.dream');
  const poses=["data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAkCAYAAAAkcgIJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA4NpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDYuMC1jMDA2IDc5LmRhYmFjYmIsIDIwMjEvMDQvMTQtMDA6Mzk6NDQgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9InhtcC5kaWQ6RTg1MkM0QTkxOTAwMTFFOThGRTRFQkI0NjgwQkU5OUEiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6NDFFRTcyNDNEQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6NDFFRTcyNDJEQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKE1hY2ludG9zaCkiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDoyZWQ1NjdlOC05YWUxLTRmNGEtOGYxZC04MTRiZWIyNjgwZGMiIHN0UmVmOmRvY3VtZW50SUQ9ImFkb2JlOmRvY2lkOnBob3Rvc2hvcDoyNGI3ODgzOC1iZWNhLTRjNGItYWRmOC0zNTVhMTk5NmQ3NzAiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz62CfswAAADMklEQVR42uyZbWhNcRzH7zk287TRZRpuMg9rnvOQlEah5rEpk1bLu+WF8kK8UN554YV4QeIqb7zYsLxREnljJYWkMIR1xdKY2RDh7l7fX32P/h3nOPee8z/3XGu/+rQ699z/Od//7/F/Z2Sz2dhQMTM2bKGYAcr4Ny+T6BJKikBEKagGs8Bc8BjcBJn/zRvzwEHwQDZY4S7FqTYGzAd1YDmYQU/+8YwRkYhRoBk0gbUOn4tX3oE34CPo4zXx4FIwjvedB3shZCDK3DgGvtq84ZfZlmeiECLh812TEGGPJcaMQMxMhpkO+6a2l0KLkZ2cpHG99+B6lGJ0FR0pEKfBC+tCofuMlNMtHvf0g1PgFljDcizh1A2mgKnckIsgqX4xTDHi9dHsBatAA1gG5nh8bwLYzJIsO/+J7/k5l4TMN4Fl4bFgNagFaT5Qav0X0AN+SMmkgE0gDkaAkTmGofSUXnAHXAWX2Wtcx5l8xUxmmDSSuPICv8ggk1JeemEea/eSEj5DjZgBhlwr6OBmZZzE5GIJsJGLpfnyGU09opvr7gJV9Ph28MzhXtmsIwxDx0FTnXsW2TxVAXaCdu54NgRug/W255psrGdtz+0Eh5SI+EuMwYUSjEvZnacgBcrBVmUOCrNUp5j0ncpncQrdwdBqo3jXnFETexo4yuS17+AgE7BPCbUgyFy2DzwCz3nthksOJ7wKh9vUXMHxupn1vZ9z1AfwENwHK8CJgCPISY7+pcyFA2AdqPflXo8CICPHEjCdD7RbYwCv/AQXQKVULR3TbtCpWZrhmQCCXoEF2hJPwxGgmkOe2wv/q3wnNc5oMR1HgJRLdZGxo4vTgJN1ca7SfpoyA5bV8Q7Xr7CM9jh8JpXwuFuJjdou2cLnJYfKdqVrWzmyG6xk/9LbrDTkzH7uviWkQxnvW5kz5zhrVeYwZBZcjPShFs5OVnN9Ag7bqlMdc0Ym3omhn/h8iDE4EWcUT9Tzpx8ne8v7toV9CPQjpowNL82OXeUh/BrFtOksw7rElCsJn/S4Vw5iG3hOjxdjmInVUMy9Yiqpfn84f80Suzg2RMwM+Yzj2zPG8H/OitR+CzAAj3O5dN8df3MAAAAASUVORK5CYII=", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAkCAYAAAAkcgIJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA4NpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDYuMC1jMDA2IDc5LmRhYmFjYmIsIDIwMjEvMDQvMTQtMDA6Mzk6NDQgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9InhtcC5kaWQ6RTg1MkM0QTkxOTAwMTFFOThGRTRFQkI0NjgwQkU5OUEiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QTU2ODE0OEFEQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QTU2ODE0ODlEQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKE1hY2ludG9zaCkiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDoyZWQ1NjdlOC05YWUxLTRmNGEtOGYxZC04MTRiZWIyNjgwZGMiIHN0UmVmOmRvY3VtZW50SUQ9ImFkb2JlOmRvY2lkOnBob3Rvc2hvcDoyNGI3ODgzOC1iZWNhLTRjNGItYWRmOC0zNTVhMTk5NmQ3NzAiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz4SHaD8AAAC8ElEQVR42tyZ24tNURzH9z4zbsc9BhlymcY0YmoSkjIkIS/e5EWYmj9AzQOZSQkPbgnJm7wgyoOXMSJJmTGhyV2EcSmMIpeR2Nt3nb4r27b25Zy9zl6n86vPnJnZe6+1vmvt9f2ttY7tuq5VLlEpf7FtO5UK8+m8gDZVgEYwX9wC3oALwMkVnvboyDo99c4AO8BV8A70gO1gMZgARoF14Bb4JYrwseufgg2F6OXdisblixA406SYKnBWgxDJapNiWjUKEUzPGDSfaRrLeglemBRTpaGM32AP3e2vNaccg0B1jPvegxG04MHgK3gNboIbnHOf/sszKccwMCbiHtHoFn5+oJi+0PxlyADGM5+ETegfoAsspZDoZGxIzNY8XOo7OAc2gxrmpopSEFMHTiWw38vgEMiYFCPmRxv4GKPBYkmzEBwEA4rrDlibRMxIsAiszGVay2rgmqmSTjNcQRaMBhvAw5g9f5p1yWgC3Z7rwrm2gSkqMXbuR/CKeTbYCFaBuT5//wzug29gkuJZh7Y6K+bonQDNfM7fkVtALdgP7oQagCLGgX30dbfIOFzCZxNvLRRilnF54KaEEHNF9eokFdPGwl0DPAKX+EoVJEauAMaCa2AO//4CbnP4H4OJfPfrwQowVLPbPQMdoJf2m2gb206nOA+Wq3zcE0LUWw0jcZej0Mw6LS2vWQF5RozkvYRirnPBqe9sIUHSnKfB7c6UihgRzzXs3etLRUyWCTSosU9Bf8j1bq4W9IoJIiIyAesnmT9kImxQjKIjd4hRbYhLIWLE4dtecAC8Cun1Ht9zS3zXj6nO0dIS08jTwzhzYYAbMG+c9Fx/EnQomIS4BxodTKKTuUPsopOpoo+j1+/7v3duHC36UWnAyBxmb/Yyv3hjPegEF8FOMDWkqmquJkRZP8FxE3Omkw1Yo2kj18RTF/nKtacpZhPtt07zrvSIx9WG6BBjRzWuyF91LBBzD214oKMwu5y+bMpYZRRlJeaPAAMA+uQdz6VYshcAAAAASUVORK5CYII=", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAkCAYAAAAkcgIJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA4NpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDYuMC1jMDA2IDc5LmRhYmFjYmIsIDIwMjEvMDQvMTQtMDA6Mzk6NDQgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9InhtcC5kaWQ6RTg1MkM0QTkxOTAwMTFFOThGRTRFQkI0NjgwQkU5OUEiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QTU2ODE0OEVEQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QTU2ODE0OEREQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKE1hY2ludG9zaCkiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDoyZWQ1NjdlOC05YWUxLTRmNGEtOGYxZC04MTRiZWIyNjgwZGMiIHN0UmVmOmRvY3VtZW50SUQ9ImFkb2JlOmRvY2lkOnBob3Rvc2hvcDoyNGI3ODgzOC1iZWNhLTRjNGItYWRmOC0zNTVhMTk5NmQ3NzAiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz5CY0EeAAADCUlEQVR42tyZTUhVQRiG7zErSAulwIQoFxWJaS4KKSgycNGmjTtxVbYrKqRFEUI/ViRCULSJQEhxF20qISikHxIsBQkiEIOgLNKyumq37PZ+8J0YxjlzZ86Z45E78ODlOHfmvDPf38z1stlsKl9aQSqPWl6JKTTt6HneQrzPGrAL1IJt4DM4Bz4q+paCEjD2/wn5jAkxt+2gDQzSK0lcEfotBTWgHbxgIScWk5iL4LdChM83cBLcBk/BtKLPLVCctJgy8EUjxIbLSQcAMq/VjsbakbSYKodjFRlHM52pUaTLZYoB0bDGZWQudDGKiU9RH0nQMg6/uVofeAb2gUrwHWzgtEITd/KipI0DgCuEthvMGDj2HLhBviWMsRLUg6P+xpOZLbQQyhN7wF0OuTbRagKcAptoHKU1GL7EWtAKHoCH4DqthOF3fXO6AMYdheEPoJHHNrb3es6yfxUDZsAZqu8UAsgMjoCXAd/VMcV+ch4Mafp9BYdNxFCN9Mpw8gz3vQN6WcBciNV+B46xk/utmF94WOr7E1yal6MkMeRILeCXI3MwhXbvkMZCVoHT4BFlei5EA8Oqx53GhAmoBnoDnoB7oJ+3Ni5BGS4qSzWilmhzmRD/D4AV4D0YZWedt4Po+xx/djpMdtc4srXy/JOhS5wQRWSTw93o9wMI+ykt6P1Ys7fUlvN54k9EIWmumt21CEeA/RyBwgjpoXLE+fEi4lmmGjy2FDLtZ3Dn5yRTMUHP2FnTFiF4r2as+G9nVBMJzyj6zJrei3B9pRwrsqCIhSMtRkeIfFIex86EFUHniaucj3KZler5a3FueXdCL66liAbwSVrloDMJVQ0jGqF1zi3FQkizdP3TLP2/kq98boKt/GwjGAjYsXWJiOFzw4RwSCqyzE+bpSulH3H4sOntzBahAOzDF9O6iwsfwRfeggo2y5RF9IutAqB73W5a5QiXhW1C4kwl5jOObjwLhIDRtWjFWIhrkkI2fT7uYk4vrnvkHD+B0EnxLFjP92AH8R6jkefMp58B/wkwADF3cNnutgMnAAAAAElFTkSuQmCC", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAkCAYAAAAkcgIJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA4NpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDYuMC1jMDA2IDc5LmRhYmFjYmIsIDIwMjEvMDQvMTQtMDA6Mzk6NDQgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9InhtcC5kaWQ6RTg1MkM0QTkxOTAwMTFFOThGRTRFQkI0NjgwQkU5OUEiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QTU2ODE0OTJEQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QTU2ODE0OTFEQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKE1hY2ludG9zaCkiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDoyZWQ1NjdlOC05YWUxLTRmNGEtOGYxZC04MTRiZWIyNjgwZGMiIHN0UmVmOmRvY3VtZW50SUQ9ImFkb2JlOmRvY2lkOnBob3Rvc2hvcDoyNGI3ODgzOC1iZWNhLTRjNGItYWRmOC0zNTVhMTk5NmQ3NzAiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz4Vl03qAAAC+UlEQVR42uyZSWgUQRSGpzvGJDpi4kJAEdwJJCokuCAqxJuI4ikXFxTEi5hcgpibkEtAQUkuXrwoIi4oSggePIgiiigigkoQFY1iwB0TJjpm8j/5R4tOz0x1dfV0GPLgY6Z7qqvqr65671WNk8lkEqVibqKEbFLMpJgi2JS4O+A4jnq5GIyCN95yWo5KCoVFxwqUawDPpRj5DN6CNk+5hWAruASO8/p//VGICSB6I7gLRhQhKi/BEXAI3AaDnt8/gMOg2pqYEG/weg4RQTkv9cfpABaBTZbqWlp0b+Z5Oy1gpk2v7MbouXZYrPpPUVyzR4DYStAK1lio/hN4CIb+iUGDjfiYBobBctAMVoDpIMnPalbQR9d4A3wN0PAGeqVtoCrAcxJzOsA6zqRB9vUbSIEeUPtXh8xjiNmM7yc4arqWBvfBNXAF/KbwJAdJgt9sMBdI/TtBmcHovwfnwCnwWrm/CjxR12NWTJmiXBreAppiyhAk5lT43JegegH0gqfg1zjnkicyy7TaAwYsxYJ8fAeXOYiSDRwEH3OUlWnX6OspNdKReeBBxGJafNqtA6fBF5/yj8B6EzFileAk14VNEZKi3OT8z2VLQBf4wWdegU4OspGYrK21LCjFjtWD8gJtrwb7wKycATmgGHGBFy2IeAz2071m710NnV0YHmjsypPpFuIF3XWC8UYygQMFppq+GMPMt8tAyFGJbbb2UV6coG9GSU/mcwOlm9/9BDVoLz0RzwAkMu/NJnka1h+lEBtZ81mwm6mLTryacAcay8AtLmI3QL5VFbUYkzfTx1GW6dXPfbifSfL5TLmegfXmyprz2RbY2/0F9Gbv6JnmKNUs4HZAzbUcxY2P8n63zVOhcX0zEHOMHWv2jMtUdrbTJ5q38xnJdJORHZgYiHF5ZlWbb5R9pnOKgtqiEuPY+ktDYx308gAvzbczYn2LXkQxsvm7x+8D3FaUo/3tsTmAMEe0fDtqenMn1jUTUozYGZ4ld9j2ak4p/Q04JsAAz0i+x1xV9pIAAAAASUVORK5CYII=", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAkCAYAAAAkcgIJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA4NpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDYuMC1jMDA2IDc5LmRhYmFjYmIsIDIwMjEvMDQvMTQtMDA6Mzk6NDQgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9InhtcC5kaWQ6RTg1MkM0QTkxOTAwMTFFOThGRTRFQkI0NjgwQkU5OUEiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QTU3QTBCNUZEQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QTU3QTBCNUVEQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKE1hY2ludG9zaCkiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDoyZWQ1NjdlOC05YWUxLTRmNGEtOGYxZC04MTRiZWIyNjgwZGMiIHN0UmVmOmRvY3VtZW50SUQ9ImFkb2JlOmRvY2lkOnBob3Rvc2hvcDoyNGI3ODgzOC1iZWNhLTRjNGItYWRmOC0zNTVhMTk5NmQ3NzAiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz40Fs9/AAAC/ElEQVR42uyZXYgNYRjHzxzn2D0dnG0RIklKhHx/FIobblwpyY3IhVubkru92TubVUjL5dqittygJHG1sklh8y1FWF+7sr454/+s/9TTNGPfd2bO7Ifz1G+bnc/3/z7v8zFzHNd1M6PFsplRZFUxVTFVMf+xmJz8cRxnOIxlKdgBHoI2lIwvg12gxz1QYkzrjJxngqXNAo3gOvghjyEfwZqAexfATLARrAQ1xmJMBcQQdAKUlQiN7D8HtoLN4CL46Tv+AOwUJ/1TTApCJoPvIUJMKdOLLfLsbJiQKGYRe3JiMxgbM87kPhPAap3N8mAMD6ZhRbAtoXu53qTkuGM5mEi3z8EMS0a54lq4yMIrU8EZHbwJeMfVS2oteBOwJp+CfaDWME4cejnPifI8LraKInot40JS9CPQB/r5v5cI5F6d4LKMYyALOH+ndREYB/aCLaCkBvkLPAePeVPPvlHwCy5Zl4KKvH42Wci1HcVESIOsGHrzE5jEZ0sCOAlmQEd3WLDXsID1x8w2SfAWnAZLfB3LYhUmjknRXM+ZSGPQz0A7OAW6Ao6/A8fAhqAsaNoBrACvKyzkCAdZzxiTWW8DPQHn9nBMkcSIjQetjJ0kRdwE99iX+U1mfze4xKWmr+tiQonWm6l1mqSXXoEDTDxhJhlxF7gL3oMb4CBTfCwxec5IewIiDnP7JWgC8wdpiaaDTWGvLVHE6MJ3NaIQmd1loI6DOw4ugP2x2oAYYjKsHZ2WQlrANN99Spz1wlCK8QQ1+95FgjrbMmOtWKlmLwkxushuZzvuF9PH7qKQqaCJjpxty68ayiyXzVxu19MDQQ+6ndo3gAhWYsWuMzj3VqofNCxNitkTCpEieg3c5yuENJXzWGR/g7MsfOlYhNfiPYyFr1xa2qZQoCy3Q3FfwW2J4pkOBvx58MF3bJ16f+kYku9mlp7sZfcalBQWqN3dI/2Lpi6IhZEu5o7aPurz1PBLAAbfAlp97UtqCcBJ8mdAFTu1TASf43yHs7U/AgwAGHJepep5KOkAAAAASUVORK5CYII=", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAkCAYAAAAkcgIJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA4NpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDYuMC1jMDA2IDc5LmRhYmFjYmIsIDIwMjEvMDQvMTQtMDA6Mzk6NDQgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9InhtcC5kaWQ6RTg1MkM0QTkxOTAwMTFFOThGRTRFQkI0NjgwQkU5OUEiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QTU3QTBCNjNEQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QTU3QTBCNjJEQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKE1hY2ludG9zaCkiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDoyZWQ1NjdlOC05YWUxLTRmNGEtOGYxZC04MTRiZWIyNjgwZGMiIHN0UmVmOmRvY3VtZW50SUQ9ImFkb2JlOmRvY2lkOnBob3Rvc2hvcDoyNGI3ODgzOC1iZWNhLTRjNGItYWRmOC0zNTVhMTk5NmQ3NzAiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz7lUYl7AAADNElEQVR42uyZyWsUQRTGexZN4kQccIkbKugkERdERBERSSAHFXJSxIMgImouKnrIyYuIggfFP8AgCIoHBVEh4gIKiVe9iCgaFReMAdcYJU6335OvQtH09Ez1dHdmwjz4JZNMpqq+qnpfveokHMexJkokrQkUNTE1MTUxZpGOs7NEIuH39iQwGYi9/ga2SdviyukKmNCpIAdaQCtoAg/BZQorfbLiPGc8VmY+6AJ7QBbUa+/dB8fAgHwULCEzQQN4BXrBoFqZ/1/iwhWypa5w9r2QbTYMPlHQa74e5vtf+flNoYoJGPt8hJggKzhNxjFebrYcnAmhHREzm/lmqZmVJNwY5mh9VnA6uBfSqghfwJaxbYZYAJ7THoNEBjSCKaRemYsmZCFdaiREIQ7b26xbc5ad9YBdBiLmgHYus83zIU9xM+Beso2XkibDCRoC15ngjWxf+MXvi8E1GsObMWtGpym8fgvmgqegG9z06KCBf5Pjvl8NdkaUV4OcqFYyQAf7KRMFVoCLtOgkdNhKjNoGT8QZOLufwTvwDHxgXmXZ0DKKijrEqXaD9zxr8urI4lYe0XPUba0ywNsh7+li2NoWlVn/wZ8dDr4PbGcu+hqO1zkhJ+xalhP5GIQcBmvAerAO7GcOOJogyZ+zoA3UmYhRMYt2vQNc4h62IxDT4WHfnaDfw7UkP/Z6CSomRg/Jow2soW6EtGLfwB3wh66VdI1lFbgAvmuVtOTucRpRYDHuaNdqpCBITZViW/NoNic8xiKDPgjOgyNgJVikfTYUMRYbfmEo4i84qlUeKiQXthbop44umgliACWXKuzgkUHZ0VmsSC2r4DUVU6Dm6i4iZFRsv5SqOzYxPoNJ83TWXcot6FTUYpImDeg3Rh3EATqeirsec9FcyiSVdZMN0oDr+tvGskNF3sNt5Hct6OtlpT5qkiLzKssfPVIcvJQmj8FJXqAiFRJ4jyJOF8iPHl4LQuvLOGcCxAN+72dVYPFEl9cfq+2JZh9L8w5enNRpPa7P4cp6bkYjyLASkO11iJc6ca7euP/3E8bTGanRtjFnzoFbNIeqXBmLt9UcHWwUPw9VnZhKi38CDADO/OlTjHzcegAAAABJRU5ErkJggg==", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAkCAYAAAAkcgIJAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAA4NpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDYuMC1jMDA2IDc5LmRhYmFjYmIsIDIwMjEvMDQvMTQtMDA6Mzk6NDQgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bXBNTTpPcmlnaW5hbERvY3VtZW50SUQ9InhtcC5kaWQ6RTg1MkM0QTkxOTAwMTFFOThGRTRFQkI0NjgwQkU5OUEiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6QTU4NUY2RDhEQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6QTU3QTBCNjZEQzEzMTFFQjlGMTBEOUEwNTM3NzdENTQiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIDIwMTkgKE1hY2ludG9zaCkiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDoyZWQ1NjdlOC05YWUxLTRmNGEtOGYxZC04MTRiZWIyNjgwZGMiIHN0UmVmOmRvY3VtZW50SUQ9ImFkb2JlOmRvY2lkOnBob3Rvc2hvcDoyNGI3ODgzOC1iZWNhLTRjNGItYWRmOC0zNTVhMTk5NmQ3NzAiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz4NauhGAAADJUlEQVR42uyZPWgUQRTHd3N3QVQkeko4ziiaoKZQCVZ+YGMjNiqiIAaFSCxEiIIWikUQ4ieo2NpFEMRK/ALFQrCQ2GgRwcYiCBrjV4zfSVz/T/8Hk3Fmb3M3u3ccefBjl9m5mfnvzHvzZs8PgsCrFavzasimxEyJScDSSXXk+37oY9AAfoLvoJ73XrEAVWhX6lXDzBwBg+AD+Apeg7tgk2XwKdAC5sr9hIeiKAksdkGGYGEEnALLwFZwAtxhuTx/BY6CnGj820cFxewFv0PEROUayFZymYmvdtNXyrVFYEElo9lmMN9RW3mZmUqJkc57HbbXwOiXuJgW8ARMj1D3BxinX4wp5VL2i/cSAQfA51j2GYRLeUEpti0+MQ20gh6wuvAWi9goaAfrwHqK/8LQ/Z7iVoLjoI+iGNL+DUI6bqJSo9lCLH7aiMs2sAU0UkSKA5fQOaOE93KZoTtPB+/nHvSRS2seeEGB3oTQDFsC3oA1NiFaqJUZWMvYP+4gxOpI2L4JlkZRrotZzka+gd0mf1JEyAx8cjjwbq6K84ZnfcwSmrlkI4mRpTCsNPIO3AcXwWlOez/Xs8sZuK6MQZZnB9Mbvd4tsB/MMe1PuhixfTEslzAkqZxtyBRk5m/QH9T6D1Q/LyZG7BDDYlKCHoEDhUEqY5kJZoEuMMR6TbY0Se7VaKYKqmcU8RliJdlbBbbz3kUaEjDgjNFfrmIsu9RxKGPLSL1Ae+v/1S2S1ZpMYv7tMmbiIV+Mr4VhedZaVjJbgpiCnSsh65X6Gwx9+vTXXOJilN9kuXFNRpCs/zpbv07ERD2TWMoPTlLQYttZJzExIYetjGHAneCtVibn+sNxnXBdiXmpHXc3svysUv6UOVVsx3UXWXMnT3ses4ackrJneX3MjDleczAzvXzzzwzf5EaYnqddOroNF4ezNuZ0bVp5D3fxAe1wVbVfNNNM0c9wD1FtkNcVYGEi59gyl9kV5nEZS/P3uARPVvsyE0ffKc6NhkYtG+8Oihmu9pm5pHxsaA/JIo4lFQD8Uv85Q8bazGWW5+a4BzyP8s0gto/ztfQ34B8BBgB4OZmgDcPsggAAAABJRU5ErkJggg=="].map(src=>{
    const im=new Image(); im.alt=''; im.src=src; rex.append(im); return im;
  });
  poses.push(find('.rest'),find('.nap'),find('.belly'));
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
  const step=(x,y,d)=>x+clamp(y-x,-d,d);
  let tracks=[],W=0,left=0,pulses=[],amplitude=0,home=0;
  let x=0,y=0,row=0,v=0,face=1,pose=-1,stride=0,flight=null;
  let now=0,last=0,raf=0,land=-1,idleAt=null,pointer=null,until=0,show='home',meal=-100;
  let first=true,prevHeight=-1,requested=false;
  const photo=document.querySelector('.profile-photo'),sum=find('.sum'),belly=find('.belly');
  const snacks=[],bits=[],puffs=[];
  let act=null,presses=0,pressUntil=0,hitX=0,hitY=0,spot=null,lastTap=null;
  let heat=0,heatDisplay=-1,wheelAt=-100,smoked=-100,dashDir=1;
  const ease=p=>p*p*(3-2*p);
  const unit=p=>clamp(p,0,1);
  function stopActivity(){
    act=null;
    photo.classList.remove('hideout');
    belly.classList.remove('checking');
    sum.style.display='none';
    delete rex.dataset.action;
  }
  function takeOver(kind){
    stopActivity();interrupt();
    pointer=null;requested=false;show='home';idleAt=null;v=0;flight=null;
    act={kind,time:now,startX:x,startY:y};rex.dataset.action=kind;
    wake();return act;
  }
  function finish(){
    stopActivity();land=now;idleAt=now;v=0;
    y=ground(row,x);paint(7);
  }
  function resetExtra(){
    stopActivity();interrupt();presses=0;lastTap=null;
    for(const f of snacks)f.el.remove();
    snacks.length=0;bits.length=0;
    for(const m of puffs)m.el.remove();
    puffs.length=0;heat=0;heatDisplay=-1;
  }
  function edge(){
    const b=photo.getBoundingClientRect();
    return {x:b.right+scrollX-left,y:b.bottom+scrollY-17};
  }
  function startHide(){
    if(reduced.matches||snacks.length||act?.kind==='dead')return;
    const p=edge();
    if(p.y-scrollY<12||p.y-scrollY>innerHeight+15)return;
    const a=takeOver('hide');
    a.p=p;a.entry=clamp(Math.abs(x-p.x)/460,.63,1.6);
    a.returnRow=visible(tracks[0])?0:destination(false);
    a.endX=a.returnRow===0?home:tracks[a.returnRow].min+6;
    photo.classList.add('hideout');
  }
  function arc(ax,ay,bx,by,p,height){
    const top=Math.max(19,Math.min(ay,by)-height);
    const u=Math.sqrt(Math.max(0,ay-top)),w=Math.sqrt(Math.max(0,by-top));
    const z=(u+w)*p-u;
    x=ax+(bx-ax)*p;y=top+z*z;
    face=bx>=ax?1:-1;
    paint(p<.1?6:z<0?1:p<.82?4:3,clamp(z*1.4,-14,14)*Math.sin(Math.PI*p));
  }
  function hiding(a,t){
    const p=a.p,inside=p.x-17;
    if(t<a.entry){
      arc(a.startX,a.startY,inside,p.y,t/a.entry,19);return;
    }
    const age=t-a.entry;
    if(age<4.4){
      const poke=(s,d)=>ease(unit((age-s)/.32))*ease(unit((s+d-age)/.19));
      const peek=poke(.27,1.48)*.96+poke(2.02,2.12);
      x=inside+13.85*peek;y=p.y+Math.sin(age*4)*1.1-(age>1.8?13:0);
      face=1;paint(7,-7*peek);return;
    }
    row=a.returnRow;
    const back=unit((age-4.4)/.83);
    arc(inside,p.y-13,a.endX,ground(row,a.endX),back,14);
    if(back===1)finish();
  }
  function playDead(a,t){
    // Rotate about the body instead of the contact point during the flip.
    const base=a.floor,up=unit(t/.36),getUp=unit((t-3.18)/.37);
    if(up===1&&getUp===0){
      y=base;belly.classList.toggle('checking',t>2.47&&t<2.89||t>3.03);
      paint(9,0,t<.52?.17*Math.sin((t-.36)/.16*Math.PI):0);return;
    }
    const p=up<1?up:getUp;
    const ang=(up<1?0:180)+180*ease(p);
    const h=up<1?16:9;
    y=base-h*4*p*(1-p);
    paint(7);
    rex.style.transform='translate3d('+(x-12.75)+'px,'+(y-18)+'px,0) scaleX('+face+') translateY(-9px) rotate('+ang+'deg) translateY(9px)';
    if(getUp===1){presses=0;finish()}
  }
  function hit(px,py){
    const near=Math.abs(px-x)<=21&&Math.abs(py-y+8)<=17;
    const again=presses>0&&performance.now()<pressUntil&&Math.hypot(px-hitX,py-hitY)<23;
    if(!near&&!again)return false;
    if(act?.kind==='dead')return true;
    if(act?.kind==='hide'&&x<edge().x-10)return false;
    presses=again?presses+1:1;
    hitX=px;hitY=py;pressUntil=performance.now()+650;
    if(act?.kind!=='tapped'){
      const a=takeOver('tapped');
      const closest=tracks.filter(t=>t.min<=t.max).reduce((a,b)=>Math.abs(a.y-y)<Math.abs(b.y-y)?a:b);
      row=closest.id;
      a.floor=ground(row,x);
    }
    act.tap=now;
    if(presses>=3){
      const base=act.floor;
      const a=takeOver('dead');a.floor=base;presses=0;
    }
    return true;
  }
  function blank(e){
    if(!e.target.closest('body')||e.target.closest('a,button,img,input,textarea,select,[contenteditable]'))return false;
    if(e.clientX+scrollX<left-12||e.clientX+scrollX>left+W+12)return false;
    // A paragraph's box often extends far past its last glyph.
    const walker=document.createTreeWalker(e.target,NodeFilter.SHOW_TEXT);
    const range=document.createRange();
    for(let node;(node=walker.nextNode());){
      if(!node.textContent.trim())continue;
      range.selectNodeContents(node);
      for(const r of range.getClientRects()){
        if(e.clientX>=r.left-1&&e.clientX<=r.right+1&&e.clientY>=r.top-1&&e.clientY<=r.bottom+1)return false;
      }
    }
    return true;
  }
  function feed(px,py){
    if(snacks.length>=12)return;
    interrupt();show='home';requested=false;pointer=null;idleAt=null;
    if(act?.kind==='hide'){row=destination(false);stopActivity()}
    const el=document.createElement('span'),value=Math.random()<.5?0:1;
    el.className='snack';el.textContent=value;
    const f={el,value,x:clamp(px,10,W-10),y:Math.max(12,py),born:now};
    const initial=f.x;
    for(let n=0;n<14&&snacks.some(q=>Math.hypot(q.x-f.x,q.y-f.y)<20);n++){
      f.x=initial+(n%2?1:-1)*(1+Math.floor(n/2))*22;
      if(f.x<10||f.x>W-10)f.x=initial;
    }
    snacks.push(f);stage.append(el);wake();
  }
  function placeSnacks(){
    for(const f of snacks){
      const age=now-f.born;
      const k=unit(age/.13),pulse=1+.15*Math.sin(k*Math.PI);
      f.el.style.transform='translate('+(f.x-9)+'px,'+(f.y-9+1.5*Math.sin(age*4))+'px) scale('+pulse+')';
    }
  }
  function startMeal(){
    const f=snacks[0];
    const a=takeOver('feed');
    const dir=f.x>=x?1:-1;
    const stopX=clamp(f.x-dir*10,13,W-13);
    const t=tracks[row];
    a.f=f;a.dir=dir;a.stopX=stopX;
    a.runX=safe(row,step(x,stopX,Math.max(0,Math.abs(stopX-x)-70)));
    if(x<t.min||x>t.max)a.runX=x;
    a.runTime=Math.abs(a.runX-x)/320;
    const nearest=tracks.filter(k=>k.max>=k.min).sort((u,v)=>Math.abs(u.y-f.y)-Math.abs(v.y-f.y))[0];
    a.drop=nearest.id;a.endX=safe(a.drop,stopX+dir*23);
    a.stopY=f.y+12;
    a.runY=ground(row,a.runX);
    a.up=clamp(Math.hypot(a.runX-stopX,a.runY-a.stopY)/590,.32,.88);
    a.down=clamp(Math.hypot(a.endX-stopX,ground(a.drop,a.endX)-a.stopY)/630,.30,.82);
  }
  function snackTime(a,t){
    if(t<a.runTime){
      const p=t/a.runTime;
      x=a.startX+(a.runX-a.startX)*p;face=a.dir;
      y=ground(row,x);paint(Math.floor(t*21)%7);return;
    }
    const past=t-a.runTime;
    if(past<a.up){
      arc(a.runX,a.runY,a.stopX,a.stopY,past/a.up,12);return;
    }
    if(!a.chewed){
      a.chewed=true;a.f.el.remove();snacks.shift();
      bits.push(a.f.value);
      const full=bits.length===3;
      sum.textContent=bits.join(' ⊕ ')+(full?' = ':' ⊕ …');
      if(full){
        const b=document.createElement('b');b.textContent=bits.reduce((m,n)=>m^n,0);
        sum.append(b);bits.length=0;
      }
      a.pause=full?1.85:.48;sum.style.display='block';
      a.half=sum.offsetWidth/2;
    }
    const age=past-a.up;
    if(age<.14){
      x=a.stopX;y=a.stopY;face=a.dir;paint(age<.07?3:7,7);
    }else if(age<a.down+.14){
      arc(a.stopX,a.stopY,a.endX,ground(a.drop,a.endX),(age-.14)/a.down,10);
    }else{
      row=a.drop;x=a.endX;y=ground(row,x);paint(7);
    }
    const cx=clamp(x,a.half+2,W-a.half-2);
    sum.style.transform='translate('+(cx-a.half)+'px,'+Math.max(scrollY+1,y-37)+'px)';
    if(age>=a.down+.14+a.pause)finish();
  }
  function special(){
    if(!act&&snacks.length)startMeal();
    if(!act)return false;
    const a=act,t=now-a.time;
    switch(a.kind){
      case 'dead':playDead(a,t);break;
      case 'tapped':
        y=a.startY-4*Math.sin(unit((now-a.tap)/.24)*Math.PI);
        paint(7,0,.17*Math.sin(unit((now-a.tap)/.16)*Math.PI));
        if(performance.now()>=pressUntil){presses=0;x=safe(row,x);finish()}
        break;
      case 'hide':hiding(a,t);break;
      case 'feed':snackTime(a,t);break;
    }
    return true;
  }
  function speedUp(distance){
    if(reduced.matches||!distance)return;
    const stamp=performance.now(),dt=clamp(stamp-wheelAt,14,100);
    const rate=Math.abs(distance)/dt;
    if(heat<.08)dashDir=x<W*.6?1:-1;
    heat=Math.min(1,heat*.82+Math.min(.92,rate*.24+Math.abs(distance)/650));
    wheelAt=stamp;idleAt=null;interrupt();wake();
  }
  function clockPath(h,boost){
    let path='M0 14';
    if(!pulses.length)return path+' H'+W;
    const start=pulses[0][0],end=pulses.at(-1)[1];
    const count=Math.max(1,Math.floor((end-start)/12));
    if(boost>.015){
      const pitch=(end-start)/(pulses.length+boost*(count-pulses.length));
      for(let a=start;a<end-2;a+=pitch){
        const b=Math.min(a+pitch*.51,end);
        path+=' H'+(a-1)+' l1 '+(-amplitude)+' H'+b+' l1 '+amplitude;
      }
    }else{
      for(const [i,[a,b]] of pulses.entries()){
        const up=i===1?h:amplitude;
        path+=' H'+(a-1)+' l1 '+(-up)+' H'+b+' l1 '+up;
      }
    }
    return path+' H'+W;
  }
  function exhaust(){
    for(let i=puffs.length-1;i>=0;i--){
      const m=puffs[i],p=(now-m.t)/.55;
      if(p>=1){m.el.remove();puffs.splice(i,1);continue}
      m.el.style.transform='translate('+clamp(m.x-m.dir*p*16,1,W-6)+'px,'+(m.y-p*m.r)+'px) scale('+(.48+p*1.35)+')';
      m.el.style.opacity=.59*(1-p);
    }
    if(heat<.52||now-smoked<.055||act||flight)return;
    const el=document.createElement('i');el.className='puff';el.style.opacity=0;
    find('.motes').append(el);
    puffs.push({el,dir:face,x:x-face*9-2,y:y-5,t:now,r:9+Math.random()*12});smoked=now;
  }
  function dash(dt){
    if(heat<.07||act||snacks.length)return false;
    const active=tracks.filter(visible);
    if(!active.length)return false;
    if(!visible(tracks[row])){
      row=active.reduce((a,b)=>Math.abs(a.y-y)<Math.abs(b.y-y)?a:b).id;
      x=safe(row,x);flight=null;
    }
    if(flight)return false;
    pointer=null;requested=false;show='home';idleAt=null;
    const t=tracks[row],end=row||!pulses.length?t.max:Math.max(t.min+6,pulses[0][0]-12);
    if(x>end+2){dashDir=-1}
    else if(x>=end-1)dashDir=-1;
    if(x<=t.min+1)dashDir=1;
    const speed=93+413*heat;
    x=clamp(x+dashDir*speed*dt,t.min,Math.max(x,end));
    y=ground(row,x);face=dashDir;v=0;
    stride=(stride+dt*(12+21*heat))%7;
    paint(Math.floor(stride),dashDir===face?heat*4:0);
    return true;
  }
  function press(e){
    if(reduced.matches||e.button!==0||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey||e.target.closest('a,button,input,textarea,select'))return;
    const px=e.clientX+scrollX-left,py=e.clientY+scrollY;
    const stamp=performance.now();
    if(e.target===photo){lastTap=null;spot='photo';return}
    if((!onBit(px,py)||presses||py<y-2&&Math.abs(px-x)<11)&&hit(px,py)){
      lastTap=null;spot=null;
      if(e.cancelable)e.preventDefault();
      return;
    }
    if(onBit(px,py)){
      interrupt();
      lastTap=null;spot=null;
      if(act?.kind==='hide'){stopActivity();row=0;x=home;y=tracks[0].y}
      show='intro';requested=true;pointer=null;idleAt=null;meal=-100;wake();return;
    }
    spot=blank(e)?{px,py,stamp}:null;
    if(!spot)lastTap=null;
    listen(e);
  }
  function release(e){
    if(reduced.matches)return;
    const tap=spot;spot=null;
    if(tap==='photo'){
      if(e.target===photo)startHide();
      return;
    }
    if(!tap||Math.hypot(e.clientX+scrollX-left-tap.px,e.clientY+scrollY-tap.py)>8||performance.now()-tap.stamp>450)return;
    if(lastTap&&tap.stamp-lastTap.stamp<460&&Math.hypot(lastTap.px-tap.px,lastTap.py-tap.py)<18){
      feed(tap.px,tap.py);lastTap=null;
    }else lastTap=tap;
  }
  addEventListener('wheel',e=>{
    if(!e.ctrlKey&&!e.metaKey)speedUp(e.deltaY*(e.deltaMode===1?17:e.deltaMode===2?innerHeight:1));
  },{passive:true});
  let touchY=null;
  addEventListener('touchstart',e=>{touchY=e.touches.length===1?e.touches[0].clientY:null},{passive:true});
  addEventListener('touchmove',e=>{
    if(touchY!==null&&e.touches.length===1){speedUp(touchY-e.touches[0].clientY);touchY=e.touches[0].clientY}
  },{passive:true});
  addEventListener('pointerdown',press);
  addEventListener('pointerup',release,{passive:true});
  addEventListener('pointercancel',()=>{spot=null;lastTap=null},{passive:true});

  // Autonomous time excludes user interactions and hidden tabs.
  const fx=document.createElement('canvas'),ctx=fx.getContext('2d');
  const aside=document.createElement('span');
  fx.className='effects';aside.className='aside';
  stage.insertBefore(fx,rex);stage.append(aside);
  const rand=(a,b)=>a+Math.random()*(b-a);
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=t=>ease(unit(t));
  const TAU=Math.PI*2;
  const mood={energy:.93,curiosity:.6,hunger:.4,mischief:.9,alert:.5};
  let scene=null,lastKind='',lastGroup='',firstDay=true;
  const lastOf={},budget={rest:30,explore:40,trouble:25,rare:5};
  let leftInDay={...budget};
  function nextGroup(){
    if(Object.values(leftInDay).every(n=>n<.001))leftInDay={...budget};
    const groups=Object.keys(budget).filter(k=>leftInDay[k]>.001);
    if(firstDay)return visible(tracks[0])&&Math.random()<.55?'explore':'trouble';
    if(lastKind==='pursuit'&&leftInDay.trouble&&lastOf.trouble!=='breach')return 'trouble';
    const urge={rest:1.5-mood.energy,explore:.55+mood.curiosity+mood.hunger/3,
      trouble:.6+mood.mischief,rare:1.2};
    const weights=groups.map(k=>leftInDay[k]*urge[k]*(k===lastGroup&&groups.length>1?0:1));
    let q=Math.random()*weights.reduce((a,b)=>a+b,0);
    return groups.find((k,i)=>(q-=weights[i])<0)||groups[0];
  }
  function nextTurn(group){
    const n=leftInDay[group];
    if(firstDay&&group==='explore')return rand(2.6,3.6);
    if(group==='rare'||n<8)return n;
    return Math.min(n-4,rand(4.2,6.15));
  }
  function interrupt(){
    if(!scene)return;
    const s=scene;scene=null;
    // Charge only time the animal actually got to play.
    leftInDay[s.group]=Math.max(0,leftInDay[s.group]-s.elapsed);
    fx.style.display=aside.style.display='none';
    if(s.letter){s.letter.remove();s.mask.remove()}
    photo.classList.remove('hideout');
    belly.classList.remove('checking');
    for(const anim of s.motion||[])anim.cancel();
    bit.style.visibility='';rex.style.filter='';
    delete rex.dataset.life;delete rex.dataset.group;
    v=0;idleAt=null;
  }
  function setupFx(s){
    const dpi=Math.min(2,window.devicePixelRatio||1);
    const top=Math.max(0,s.floor-85);
    const height=135;
    fx.width=Math.round(W*dpi);fx.height=Math.round(height*dpi);
    Object.assign(fx.style,{top:top+'px',left:'0',width:W+'px',height:height+'px',display:'block'});
    ctx.setTransform(dpi,0,0,dpi,0,-top*dpi);
    s.clear=()=>ctx.clearRect(0,top,W,height);
  }
  function say(message,cx,cy,alpha=1){
    aside.textContent=message;aside.style.display='block';
    aside.style.left=clamp(cx-aside.offsetWidth/2,0,W-aside.offsetWidth)+'px';
    aside.style.top=Math.max(0,cy-37)+'px';aside.style.opacity=alpha;
  }
  function travel(s,progress,mode='run'){
    const p=unit(progress),d=s.toX-s.fromX;
    if(s.src!==s.dest||mode==='leap'){
      arc(s.fromX,s.fromY,s.toX,s.toY,p,s.src===s.dest?21:32);
      if(p>=1)row=s.dest;
    }else{
      face=Math.sign(d)||face;
      x=mix(s.fromX,s.toX,p*p*(3-2*p));y=ground(row,x);
      const frame=Math.floor(Math.abs(x-s.fromX)/(mode==='walk'?4:7))%7;
      paint(p>.98?7:frame,0,0);
    }
  }
  function hop(a,b,id,p,h=23){
    arc(a,ground(row,a),b,ground(id,b),unit(p),h);
    if(p>=1)row=id;
  }
  function dotAt(px,py){
    dotX=px;dotY=py;dotS=px;
    bit.setAttribute('cx',px);bit.setAttribute('cy',py-tracks[0].y+14);
  }
  function newScene(){
    const lanes=tracks.filter(visible);
    if(!lanes.length)return;
    if(!visible(tracks[row])){
      row=lanes[0].id;x=safe(row,x);y=ground(row,x);
    }
    const group=nextGroup(),duration=nextTurn(group);
    const top=lanes[0].id===0;
    const options={
      rest:['sniff','stroll','nap'],
      explore:['vault','hunt','inspect'],
      trouble:['breach','letter','burst'],
      rare:['overdrive','shock']
    }[group];
    if(group==='explore'&&top&&mood.alert>.6)options.push('peek','peek');
    if(top&&pulses.length)options.push(...(group==='explore'?['pursuit','peek']:group==='trouble'?['glitch']:[]));
    if(group==='explore'&&mood.hunger>.6)options.push('hunt','hunt');
    if(group==='rest'&&mood.energy<.48)options.push('nap','nap');
    let kind=pick(options.filter(k=>k!==lastOf[group]));
    if(firstDay)kind=group==='explore'&&top?'pursuit':'breach';
    else if(group==='trouble'&&(lastKind==='pursuit'||!lastOf.trouble)&&lastOf.trouble!=='breach')kind='breach';
    if((!top||!pulses.length)&&kind==='pursuit')kind='vault';
    if(group==='explore'&&kind==='vault'&&lanes.length===1)kind=lastOf.explore==='hunt'?'inspect':'hunt';
    const s={kind,group,duration,elapsed:0,src:row,dest:row,fromX:x,fromY:y,dir:face,
      seed:Math.random()*100,lanes};
    if(['pursuit','peek','glitch'].includes(kind))s.dest=0;
    if(kind==='vault'&&lanes.length>1){
      s.dest=pick(lanes.filter(l=>l.id!==row&&Math.abs(l.id-row)<=2).map(l=>l.id))??lanes[0].id;
    }
    if(kind==='breach'||kind==='overdrive'){
      const roomy=lanes.filter(t=>flatEnd(t)-t.min>=85);
      const above=roomy.filter(t=>lanes.some(k=>k.id===t.id+1));
      const choices=above.length?above:roomy;
      if(choices.length)s.dest=(choices.find(t=>t.id===row)||pick(choices)).id;
      else kind=s.kind='burst';
    }
    const t=tracks[s.dest],range=t.max-t.min;
    s.toX=safe(s.dest,t.min+rand(.2,.8)*range);
    if(kind==='stroll')s.toX=safe(row,x+pick([-1,1])*rand(60,150));
    if(kind==='nap')s.toX=safe(row,x+rand(-72,53));
    if(kind==='sniff')s.toX=safe(row,x+face*rand(13,33));
    if(kind==='letter'||kind==='inspect')s.toX=t.min+2;
    if(kind==='glitch')s.toX=pulses[0][1]-4;
    if(kind==='peek'){s.p=edge();s.toX=home;photo.classList.add('hideout')}
    if(kind==='pursuit'){
      s.toX=safe(0,Math.min(flatEnd(t),Math.max(t.min,x)));
      s.chaseDir=s.toX<(flatEnd(t)+t.min)/2?1:-1;
    }
    if(kind==='vault'){
      s.back=pick(lanes.filter(k=>k.id!==s.dest))||t;
      s.backX=safe(s.back.id,s.toX+pick([1,-1])*rand(63,211));
    }
    s.floor=t.y+(t.id?.5:0);
    if(['breach','overdrive','burst','shock','glitch','hunt','letter'].includes(kind))setupFx(s);
    if(kind==='breach'||kind==='overdrive'){
      const right=flatEnd(t),room=right-t.min;
      s.dir=s.fromX<t.min+room*.58?1:-1;
      s.reach=clamp(room*.38,38,70);
      const pad=s.reach+11,span=clamp(room*.12,14,29);
      s.gap=span;
      s.cut=s.dir>0?rand(t.min+pad,right-span):rand(t.min+span,right-pad);
      // On wide screens, prefer the clear space to the right of the profile.
      if(!t.id&&room>410)s.cut=clamp(s.cut,t.min+room*.56,right-(s.dir>0?span:pad));
      s.toX=s.cut-s.dir*s.reach;
      s.below=lanes.find(k=>k.id===t.id+1)||t;
      s.landX=safe(s.below.id,s.cut+s.dir*rand(12,32));
    }
    if(['burst','hunt','shock'].includes(kind)){
      s.dir=s.fromX<t.min+range*.52?1:-1;
      s.toX=safe(s.dest,t.min+range*(s.dir>0?.25:.75));
      s.reach=Math.min(79,range*.5);
    }
    s.toY=ground(s.dest,s.toX);
    s.sparks=Array.from({length:48},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);
    s.char=pick(['0','1']);
    scene=s;lastKind=kind;lastGroup=group;lastOf[group]=kind;firstDay=false;
    rex.dataset.life=kind;rex.dataset.group=group;
  }
  function flatEnd(t){return t.id===0&&pulses.length?pulses[0][0]-14:t.max}
  function live(dt){
    if(!scene)newScene();
    if(!scene)return false;
    const s=scene;
    const spill=Math.max(0,s.elapsed+dt-s.duration);
    s.elapsed=Math.min(s.elapsed+dt,s.duration);
    const p=s.elapsed/s.duration;
    const tired=s.group==='rest';
    mood.energy=unit(mood.energy+dt*(tired?.135:s.group==='explore'?-.035:-.082));
    mood.curiosity=unit(mood.curiosity+dt*(tired?.11:s.group==='explore'?-.09:.02));
    mood.hunger=unit(mood.hunger+dt*(s.kind==='hunt'?-.25:.032));
    mood.mischief=unit(mood.mischief+dt*(s.group==='trouble'?-.17:s.kind==='pursuit'?.23:.055));
    mood.alert=unit(mood.alert-dt*.035);
    if(s.clear)s.clear();
    aside.style.display='none';
    switch(s.kind){
      case 'peek': peek(s,p);break;
      case 'pursuit': pursue(s,p);break;
      case 'vault': parkour(s,p);break;
      case 'breach':case 'overdrive':breakRule(s,p);break;
      case 'letter': letter(s,p);break;
      case 'glitch': glitch(s,p);break;
      case 'hunt':case 'burst':case 'shock': targets(s,p);break;
      default: quiet(s,p);
    }
    if(p>=1){
      row=visible(tracks[row])?row:s.dest;
      x=safe(row,x);y=ground(row,x);interrupt();
      if(spill>0)newScene();
      if(scene)scene.elapsed=spill;
    }
    return true;
  }
  function quiet(s,p){
    if(p<.32){travel(s,p/.32,'walk');return}
    face=s.kind==='inspect'?-1:s.dir;
    if(s.kind==='nap'){
      if(p>.39&&p<.92){paint(8);return}
      paint(7,0,.32*Math.sin(Math.PI*unit((p-.32)/.07)));return;
    }
    if(s.kind==='stroll'&&p>.58){
      const stop=safe(row,s.toX-s.dir*67);
      x=mix(s.toX,stop,smooth((p-.58)/.39));face=Math.sign(stop-s.toX)||face;
      y=ground(row,x);paint(p>.95?7:Math.floor(s.elapsed*8)%7);return;
    }
    if(s.kind==='sniff'&&p>.78)face=-s.dir;
    const bend=Math.sin(Math.PI*unit((p-.41)/.32));
    paint(7,(s.kind==='inspect'?-17:14)*bend+3*Math.sin(p*36),.13*bend);
  }
  function peek(s,p){
    const dest=s.p.x-17;
    if(p<.24)arc(s.fromX,s.fromY,dest,s.p.y,p/.24,20);
    else if(p<.79){
      const out=smooth((p-.28)/.055)-smooth((p-.45)/.045)+smooth((p-.54)/.045)-smooth((p-.73)/.04);
      face=1;x=dest+14*out;y=s.p.y-(p>.5?14:0)+Math.sin(31*p);
      paint(7,-9*out);
    }else{row=0;arc(dest,s.p.y-14,home,tracks[0].y,(p-.79)/.21,18)}
  }
  function pursue(s,p){
    if(p<.18){travel(s,p/.18);return}
    row=0;
    const t=tracks[0],end=flatEnd(t);
    if(end-t.min<40){
      const dst=pulses.length?pulses[0][1]-4:t.max;
      const a=unit((p-.18)/.68);
      if(p<.86)arc(s.toX,s.toY,dst,ground(0,dst),a,14);
      else {x=dst;y=ground(0,x);paint(7,-11)}
      return;
    }
    const d=s.chaseDir;
    const stop=clamp(s.toX+d*mix(220,365,(Math.sin(s.seed)+1)/2),t.min,end);
    const f=smooth((p-.18)/.61);
    x=mix(s.toX,stop,f);face=d;y=t.y;
    const z=unit((p-.53)/.20);
    if(z>0&&z<1){y-=4*z*(1-z)*16;paint(z<.5?1:4,-6+z*13)}
    else paint(p>.77?7:Math.floor(s.elapsed*16)%7,p>.78?-12:0);
    // Accelerate the sample just as the runner catches up.
    const start=clamp(s.toX+55*d,home+16,end);
    const target=clamp(stop+18*d,home+16,end);
    if(p<.36)dotAt(mix(dotX,start,smooth((p-.18)/.18)),t.y);
    else if(p<.72)dotAt(mix(start,target,smooth((p-.36)/.36)),t.y);
  }

  function parkour(s,p){
    if(p<.25){travel(s,p/.25,'leap');return}
    const t=tracks[s.dest],j=s.back,dir=s.toX<(t.min+t.max)/2?1:-1;
    const edge=safe(t.id,s.toX+dir*Math.min(200,(t.max-t.min)*.42));
    if(p<.53){
      row=s.dest;face=dir;x=mix(s.toX,edge,smooth((p-.26)/.26));y=ground(row,x);
      paint(Math.floor(s.elapsed*19)%7);return;
    }
    if(p<.77){
      arc(edge,ground(s.dest,edge),s.backX,ground(j.id,s.backX),(p-.53)/.24,36);return;
    }
    row=j.id;x=s.backX;y=ground(row,x);face=-dir;
    paint(7,p>.84?-9:0,.26*Math.sin(Math.PI*unit((p-.77)/.045)));
  }
  // Render a short pixel plume in the mouth's coordinate system. The molten
  // core expands first, then sparks escape and the ash drifts upwards.
  function fire(s,px,py,tx,ty,p,blue=false){
    if(p<=0||p>=1)return;
    const palette=blue?['#316ad4','#2494ed','#55dcff','#dbfbff']:['#dc4721','#f77b19','#ffba22','#ffef85'];
    const u=smooth(p/.32),tail=smooth((p-.68)/.32);
    const time=s.elapsed;
    ctx.save();ctx.translate(px,py);ctx.rotate(Math.atan2(ty-py,tx-px));
    const len=Math.hypot(tx-px,ty-py);
    for(let layer=0;layer<4;layer++){
      ctx.fillStyle=palette[layer];
      for(let k=0;k<len+3;k+=1.5){
        const q=k/len;
        if(q<tail||q>u*(1-layer*.095)+.042*Math.sin(37*time+layer))continue;
        const bend=1.25*Math.sin(17*time-q*9)*q;
        const wide=(1.05+Math.sin(q*2.18)*7.5)*(.87+.14*Math.sin(35*time-q*16)+.12*Math.sin(q*34-time*21));
        const radius=Math.max(.6,wide*(1-layer*.24))*(1-tail*.6);
        ctx.fillRect(Math.round(k),Math.round(bend-radius),2.3,Math.ceil(2*radius));
      }
    }
    for(const [n,b,c,d] of s.sparks){
      const q=(n+time*(1.45+b*.95))%1;
      if(q>u||q<tail)continue;
      ctx.fillStyle=palette[Math.floor(d*3)];
      ctx.fillRect(Math.round(q*(len+6)),Math.round((c-.54)*q*29),1.5+b*2,1.4+b);
    }
    ctx.restore();
  }
  function scatter(s,px,py,t,style='ash'){
    if(t<=0||t>=1)return;
    ctx.save();
    for(let i=0;i<(style==='digits'?13:25);i++){
      const [a,b,c,d]=s.sparks[i],q=unit(t*(1+b*.6));
      const dx=(a-.5)*q*107,dy=-q*(14+52*c)+q*q*(style==='ash'?15:63);
      ctx.globalAlpha=(1-q*q)*.94;
      ctx.fillStyle=style==='blue'?['#3f79bc','#22b7d2','#5a7fa4'][i%3]:
        q>.6||i%4===1?'#79828c':i%3?'#e9731a':'#ffb441';
      if(style==='digits'){
        ctx.font='bold '+(8+Math.floor(4*d))+'px Menlo,monospace';
        ctx.fillText(a>.5?'1':'0',px+dx,py+dy);
      }else{
        ctx.save();ctx.translate(px+dx,py+dy);ctx.rotate(q*12*b);
        ctx.fillRect(-1,-1,1.4+d*3,1.4+c*2);ctx.restore();
      }
    }
    ctx.restore();
  }
  function smoke(s,px,py,t){
    if(t<=0||t>=1)return;
    ctx.save();
    for(let i=0;i<9;i++){
      const a=unit((t-i*.052)*1.92),k=s.sparks[i];
      ctx.globalAlpha=Math.sin(a*Math.PI)*.4;
      ctx.fillStyle=i%2?'#6f7981':'#a6a6a6';
      ctx.beginPath();ctx.arc(px+(k[1]-.5)*a*21,py-a*(18+k[0]*17),1.5+3*a,0,TAU);ctx.fill();
    }
    ctx.restore();
  }
  function trace(points,portion,colour,width=1.4,bead=false){
    const dist=[0];
    for(let i=1;i<points.length;i++)dist.push(dist.at(-1)+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
    const at=unit(portion)*dist.at(-1);
    ctx.beginPath();ctx.moveTo(...points[0]);
    let tip=points[0];
    for(let i=1;i<points.length;i++){
      const f=unit((at-dist[i-1])/(dist[i]-dist[i-1]));
      tip=points[i].map((n,j)=>mix(points[i-1][j],n,f));ctx.lineTo(...tip);
      if(f<1)break;
    }
    ctx.strokeStyle=colour;ctx.lineWidth=width;ctx.lineJoin='round';ctx.stroke();
    if(bead){ctx.fillStyle='#ea7a20';ctx.beginPath();ctx.arc(...tip,3,0,TAU);ctx.fill()}
    return tip;
  }
  function mend(s,p){
    if(p<=.29||p>=.985)return;
    const t=unit((p-.29)/.075),restore=smooth((p-.91)/.075);
    const half=s.gap*t*(1-restore),px=s.cut,py=s.floor;
    const a=px-half,b=px+half;
    ctx.fillStyle='white';ctx.fillRect(a,py-1.8,2*half,3.6);
    const repair=unit((p-.56)/.20);
    for(const [u,d] of [[a,-1],[b,1]]){
      if(repair<1){
        ctx.fillStyle=p<.46?'#ef7821':'#767f8a';
        ctx.fillRect(u-1.5,py-1.5,3,3);
        ctx.fillStyle='#ad8b6c';ctx.fillRect(u+d*2-1,py-.5,2,1);
      }
    }
    if(!repair)return;
    const lift=Math.min(12,s.gap*.6)*(1-restore);
    const path=[[a,py],[a+lift,py-lift],[b-lift,py-lift],[b,py]];
    ctx.save();ctx.globalAlpha=1-restore;
    trace(path,repair,'#8898a9',1.5,repair<1);
    if(repair===1&&p<.93){
      const q=unit((p-.76)/.17);
      const pts=[[a-24,py],...path,[b+24,py]];
      trace(pts,q,'#a3a9ae',1.15,true);
    }
    ctx.restore();
  }
  function breakRule(s,p){
    const blue=s.kind==='overdrive',dir=s.dir,px=s.cut,py=s.floor;
    if(p<.16){travel(s,p/.16);return}
    row=s.dest;face=dir;
    const breath=(p-.219)/.173;
    if(p<.41){
      const lean=Math.sin(Math.PI*unit((p-.16)/.059));
      const kick=5*Math.sin(Math.PI*unit(breath));
      x=s.toX-dir*kick;y=s.toY;
      paint(p<.22?7:4,lean*-17+7,lean*.17);
      if(lean>0){
        ctx.fillStyle=blue?'#25abff':'#ff8b23';
        ctx.beginPath();ctx.arc(x+dir*13,y-13,1+lean*2,0,TAU);ctx.fill();
      }
      fire(s,x+dir*11,y-11,px,py,breath,blue);
    }
    mend(s,p);
    scatter(s,px,py,(p-.295)/.2,blue?'blue':'ash');
    smoke(s,px,py,(p-.355)/.26);
    if(!s.dest&&p<.932){
      // Keep the header's sample out of the open circuit until the bypass closes.
      if(p<.296){
        if(s.approach===undefined)s.approach=dotX;
        dotAt(mix(s.approach,px,smooth((p-.16)/.124)),py);
      }else{
        bit.style.visibility='hidden';
        if(p>.76){dotS=px+s.gap+24;dotDir=1}
      }
    }else bit.style.visibility='';
    if(p<.41)return;
    if(p<.56){
      const u=smooth((p-.425)/.133);
      x=mix(s.toX,px,u);y=s.toY;
      paint(p<.43?7:Math.floor(s.elapsed*16)%7,p>.535?15:0);return;
    }
    const b=s.below,drop=b.id!==s.dest;
    const bottom=ground(b.id,s.landX);
    if(p<.705){
      const u=unit((p-.56)/.145);
      x=mix(px,s.landX,u);y=mix(s.toY,bottom,u*u)-(drop?0:19)*4*u*(1-u);
      paint(1,360*smooth(u)+9*Math.sin(Math.PI*u));return;
    }
    row=b.id;x=s.landX;y=bottom;
    if(p<.787){paint(5,0,.4*Math.sin(Math.PI*(p-.705)/.082));return}
    face=-dir;
    if(blue){paint(p<.94?9:7);return}
    paint(7,-19*Math.sin(Math.PI*unit((p-.79)/.2)));
    if(p<.914)say('?',x,y+3,Math.sin(Math.PI*(p-.787)/.127));
  }
  function glitch(s,p){
    if(p<.23){travel(s,p/.23,'leap');return}
    row=0;face=1;x=s.toX;y=s.toY;
    const target=pulses[1][0]+5;
    if(p<.4){
      paint(4,0);fire(s,x+11,y-12,target+6,y+4,(p-.25)/.15);
      if(p>.32&&!s.bitOff){s.bitOff=true;meal=now}
    }else{
      scatter(s,target,y,(p-.37)/.18,'digits');
      const u=unit((p-.38)/.27);
      const back=clamp(s.toX-73,tracks[0].min,s.toX);
      x=mix(s.toX,back,u);y=mix(s.toY,ground(0,back),u)-18*4*u*(1-u);
      if(u<1)paint(1,-360*u);else paint(p<.82?9:7);
      if(p>.55&&p<.95)say('Timing Violation',x,y+2,unit((.95-p)/.08));
    }
  }
  function targets(s,p){
    if(p<.22){travel(s,p/.22);return}
    row=s.dest;face=s.dir;
    const q=s.dir,px=clamp(s.toX+s.reach*q,11,W-12),py=s.toY-12;
    const hunt=s.kind==='hunt',blast=s.kind==='shock';
    if(p<(hunt?.56:.435)){
      ctx.fillStyle='#e87321';ctx.font='bold 14px Menlo,monospace';
      ctx.fillText(s.char,px-4,py+Math.sin(p*43)*2+5);
    }
    if(hunt){
      const dst=safe(row,px-q*10);
      const u=smooth((p-.29)/.28);
      x=mix(s.toX,dst,u);y=ground(row,x);
      paint(p<.29?7:p<.57?Math.floor(s.elapsed*14)%7:p<.63?4:7,p>.6?8*Math.sin(46*p):0);
      if(p>.59&&p<.86)say('+ '+s.char,x,y+2,unit((.86-p)/.06));return;
    }
    x=s.toX;y=s.toY;
    if(p<.58){
      paint(p<.305?7:4,-8);
      fire(s,x+q*11,y-11,px,py,(p-.31)/.234,blast);
    }else paint(blast&&p<.9?9:7,0);
    scatter(s,px,py,(p-.427)/.30,'digits');
    smoke(s,x+q*12,y-11,(p-.565)/.30);
    if(blast&&p>.43&&!s.motion){
      s.motion=heads.filter((_,i)=>visible(tracks[i])).map((h,i)=>h.animate(
        [{transform:'translateY(0)'},{transform:'translateY(-6px)',offset:.27},{transform:'translateY(1px)',offset:.58},{transform:'translateY(0)'}],
        {duration:465,delay:i*87,easing:'ease-out'}));
      if(visible(tracks[0]))s.motion.push(photo.animate([
        {transform:'rotate(0)'},{transform:'rotate(-3deg)'},{transform:'rotate(2deg)'},
        {transform:'rotate(-.8deg)'},{transform:'rotate(.4deg)'},{transform:'rotate(0)'}
      ],{duration:1000,easing:'ease-out'}));
    }
  }
  function letter(s,p){
    if(p<.25){travel(s,p/.25);return}
    row=s.dest;x=s.toX;y=s.toY;face=-1;
    const target=heads[row];
    if(!s.letter){
      // A temporary visual copy leaves the underlying text selectable and in place.
      const text=target.firstChild,range=document.createRange();
      if(!text||text.nodeType!==3){paint(7);return}
      range.setStart(text,text.length-1);range.setEnd(text,text.length);
      const r=range.getBoundingClientRect(),style=getComputedStyle(target);
      s.lx=r.left+scrollX-left;s.ly=r.top+scrollY;s.lw=r.width;
      s.letter=document.createElement('span');s.letter.className='loose';
      s.letter.textContent=text.data.slice(-1);
      Object.assign(s.letter.style,{fontFamily:style.fontFamily,fontSize:style.fontSize,fontWeight:style.fontWeight,
        color:style.color,left:s.lx+'px',top:s.ly+'px',lineHeight:r.height+'px'});
      s.mask=document.createElement('span');
      Object.assign(s.mask.style,{position:'absolute',left:s.lx+'px',top:s.ly+'px',width:r.width+1+'px',
        height:Math.min(r.height,s.toY-s.ly-1)+'px',background:'white'});
      stage.insertBefore(s.mask,fx);stage.insertBefore(s.letter,fx);
    }
    const bite=unit((p-.26)/.18);
    x=s.toX-12*Math.sin(Math.PI*bite);
    const t=unit((p-.36)/.48),jump=Math.sin(t*Math.PI);
    const d=Math.min(34,W-s.lx-18);
    s.letter.style.transform='translate('+d*jump+'px,'+(-17*Math.abs(Math.sin(t*TAU))*jump)+'px) rotate('+(jump*35)+'deg)';
    paint(t>.36&&t<.67?5:p<.38?4:7,-jump*8,t>.38&&t<.61?.31:0);
    if(p>.63&&p<.78)say('!',x+14,y+1);
  }

  function setPose(i){
    if(i===pose)return;
    if(pose>=0)poses[pose].classList.remove('shown');
    poses[i].classList.add('shown');pose=i;
  }
  // One continuous stroke, with the final stretch of the title rule acting as a clock.
  let dotS=0,dotDir=-1,railLength=0,dotX=0,dotY=0,nearBite=false;
  function onBit(px,py){
    return pulses.length&&bit.style.display!=='none'&&Math.hypot(px-dotX,py-dotY)<12;
  }
  function paintClock(dt=0){
    const age=now-meal;
    const h=amplitude*(age<0?1:age<.14?1-age/.14:clamp((age-2)/.35,0,1));
    const boost=Math.round(heat*50)/50;
    if(h!==prevHeight||heatDisplay!==boost){
      heatDisplay=boost;prevHeight=h;
      const oldLength=railLength;
      line.setAttribute('d',clockPath(h,boost));
      railLength=line.getTotalLength();
      if(pulses.length&&oldLength>0){
        const start=pulses[0][0]-1;
        if(dotS>start)dotS=start+(dotS-start)*(railLength-start)/(oldLength-start);
      }
    }
    if(!pulses.length||reduced.matches){bit.style.display=label.style.display='none';return}
    const a=pulses[1][0];
    // Integrate distance along the same SVG stroke that paints the steps.
    const lo=Math.min(home+17,pulses[0][0]-5),hi=railLength-6;
    const biteS=a+1+3*(Math.hypot(amplitude,1)-1);
    if(!dotS)dotS=hi;
    nearBite=false;
    if(show==='intro'&&row===0&&!act&&heat<.07){
      const gap=Math.abs(x-(pulses[0][1]-4));
      const speed=requested?171:93;
      const targetTime=Math.max(.13,gap/speed+(gap>28?.21:.08));
      const rate=clamp(Math.abs(dotS-biteS)/targetTime,Math.min(28,Math.abs(dotS-biteS)*3),485);
      dotS=step(dotS,biteS,rate*dt);
      nearBite=Math.abs(dotS-biteS)<3.8;
    }else{
      const speed=clamp((hi-lo)/4.5,46,134)*(1+heat*1.8);
      dotS+=dotDir*speed*dt;
      if(dotS<=lo||dotS>=hi)dotDir=dotS>=hi?-1:1;
    }
    dotS=clamp(dotS,lo,hi);
    const point=line.getPointAtLength(dotS);
    dotX=point.x;dotY=point.y+tracks[0].y-14;
    bit.setAttribute('cx',point.x);bit.setAttribute('cy',point.y);
    bit.style.display=age<.64?'none':'';
    bit.setAttribute('r',3*unit((age-.64)/.16));
    if(age>=0&&age<.85){
      label.style.display='block';label.textContent=age<.15?'1':'0';
      label.style.transform='translate('+(a-2)+'px,'+(tracks[0].y-amplitude-11-12*age)+'px)';
      label.style.opacity=clamp((.85-age)/.4,0,1);
    }else label.style.display='none';
  }
  function ground(i,pos){
    if(i)return tracks[i].y;
    const index=pulses.findIndex(([a,b])=>pos>=a&&pos<=b);
    return tracks[i].y-(index===1?prevHeight:index<0?0:amplitude);
  }
  // Keep feet clear of the heading and off a vertical signal edge.
  function safe(i,pos){
    const t=tracks[i];pos=clamp(pos,t.min,t.max);
    if(!i)for(const [a,b] of pulses){
      if(pos>=a-4&&pos<a+4)pos=pos<a?a-4:a+4;
      if(pos>b-4&&pos<=b+4)pos=pos>b?b+4:b-4;
    }
    return clamp(pos,t.min,t.max);
  }
  function measure(){
    const r=title.getBoundingClientRect(),w=r.width;
    const newTracks=heads.map((el,i)=>{
      const range=document.createRange();range.selectNodeContents(el);
      const edge=Array.from(range.getClientRects()).at(-1).right-r.left;
      const bottom=(i?el:title).getBoundingClientRect().bottom+scrollY;
      return {id:i,y:bottom-(i?1:2),min:Math.ceil(edge)+23,max:w-15};
    });
    left=r.left+scrollX;stage.style.left=left+'px';
    if(w===W&&tracks.length&&newTracks.every((t,i)=>Math.abs(tracks[i].y-t.y)<.01&&tracks[i].min===t.min))return;
    resetExtra();railLength=0;dotS=0;
    const ratio=x/(W||1);
    tracks=newTracks;W=w;
    stage.style.width=W+'px';clock.style.top=tracks[0].y-14+'px';
    const available=tracks[0].max-tracks[0].min;
    const pattern=available>=340?[32,11,17,24,44,18,17,17,33,25,17]:
                  available>=172?[25,11,15,17,32,16,16]:available>=59?[18,10,13]:[];
    const span=pattern.reduce((a,b)=>a+b,0);
    let start=W-span-Math.min(28,Math.max(17,available*.10));
    pulses=[];
    for(let k=0;k<pattern.length;k+=2){
      pulses.push([start,start+pattern[k]]);start+=pattern[k]+(pattern[k+1]||0);
    }
    amplitude=available>=340?10:8;
    home=tracks[0].min+Math.min(9,Math.max(0,available*.06));
    if(!pulses.length||reduced.matches){show='home';requested=false}
    if(tracks[row].min>tracks[row].max)row=tracks.find(t=>t.max>=t.min)?.id??0;
    x=first?(pulses.length&&!reduced.matches?Math.max(home,pulses[0][0]-151):home):safe(row,ratio*W);
    first=false;flight=null;v=0;prevHeight=-1;
    title.classList.add('play');stage.classList.add('ready');
    paintClock();y=ground(row,x);paint(7);wake();
  }
  function paint(i,tilt=0,press=0){
    const sleep=i===8;
    setPose(i);
    rex.style.visibility=tracks[row].max<tracks[row].min?'hidden':'';
    const dpr=window.devicePixelRatio||1;
    const xx=Math.round((x-12.75)*dpr)/dpr, yy=Math.round((y-18)*dpr)/dpr;
    rex.style.transform='translate3d('+xx+'px,'+yy+'px,0) scaleX('+face+') rotate('+tilt+'deg) scale('+(1+press*.35)+','+(1-press)+')';
    dream.style.display=sleep&&x<W-33?'block':'none';
    if(sleep)dream.style.transform='translate('+(x+8)+'px,'+(y-6)+'px)';
  }
  function visible(t){
    const bottom=t.y-scrollY;
    return bottom>=20&&bottom<=innerHeight-3&&t.min<=t.max;
  }
  function destination(chase){
    const active=tracks.filter(visible);
    if(!active.length)return row;
    if(!chase)return active[0].id;
    const goal=pointer.y+scrollY;
    const score=t=>Math.abs(t.y-goal)-(t.id===row?17:0);
    return active.reduce((a,b)=>score(a)<score(b)?a:b).id;
  }
  function leap(id,end,extra=0){
    end=safe(id,end);
    const bottom=ground(id,end),dy=bottom-y,dx=end-x;
    const lift=id===row?12:Math.min(48,18+Math.abs(dy)*.072);
    const apex=Math.max(19,Math.min(y,bottom)-lift-extra);
    const up=Math.sqrt(Math.max(0,y-apex)),down=Math.sqrt(Math.max(0,bottom-apex));
    const duration=clamp(Math.max((up+down)*.036,Math.abs(dx)/230),.31,1.18);
    flight={id,start:now+.068,apex,up,down,duration,from:x,end};
    if(Math.abs(dx)>2)face=Math.sign(dx);
    v=0;idleAt=null;
  }
  function fly(){
    const j=flight,p=clamp((now-j.start)/j.duration,0,1);
    if(now<j.start){paint(5,0,.17*Math.sin((j.start-now)/.068*Math.PI));return}
    // Two halves share gravity, even for jumps between unevenly spaced sections.
    const z=(j.up+j.down)*p-j.up;
    x=j.from+(j.end-j.from)*p;y=j.apex+z*z;
    if(p>=1){
      row=j.id;x=j.end;y=ground(row,x);land=now;flight=null;paint(5);return;
    }
    paint(p<.1?6:z<0?1:p<.84?4:3,clamp(z*2,-15,14)*Math.sin(Math.PI*p));
  }
  function crossPulse(goal){
    if(row||!pulses.length||Math.abs(goal-x)<2)return false;
    const dir=Math.sign(goal-x);
    for(const [a,b] of (dir>0?pulses:[...pulses].reverse())){
      const on=x>=a&&x<=b;
      const enter=dir>0?a:b,exit=dir>0?b:a;
      const edge=on?exit:enter;
      if((edge-x)*dir>=0&&(edge-x)*dir<=10&&(goal-edge)*dir>=0){
        let end=goal;
        if(Math.abs(goal-x)>60){
          end=on?exit+dir*8:(a+b)/2;
          const next=pulses.find(p=>dir>0?p[0]>exit&&p[0]-exit<28:p[1]<exit&&exit-p[1]<28);
          if(on&&next)end=(next[0]+next[1])/2;
        }
        leap(0,end);return true;
      }
    }
    return false;
  }
  function tick(stamp){
    raf=0;
    if(document.hidden||!tracks.length)return;
    const dt=last?clamp((stamp-last)/1000,0,.04):0;
    now+=dt;last=stamp;
    if(stamp-wheelAt>95)heat=Math.max(0,heat-dt*.92);
    exhaust();placeSnacks();
    if(reduced.matches){
      resetExtra();flight=null;row=0;x=home;y=tracks[0].y;face=1;v=0;
      paintClock();paint(7);return;
    }
    const chase=!!pointer&&stamp<until;
    if(chase||(!requested&&(row!==0||scrollY>20)))show='home';
    if(requested&&!visible(tracks[0])){requested=false;show='home'}
    paintClock(dt);
    if(special()||dash(dt)){wake();return}
    if(flight){fly();wake();return}
    if(!chase&&!requested&&show==='home'&&heat<.07&&live(dt)){wake();return}
    const goal=destination(chase);
    const cursor=chase?pointer.x+scrollX-left:0;
    if(goal!==row&&now-land>.13){
      const dir=Math.sign(goal-row);
      let next=row+dir;
      while(next!==goal&&!visible(tracks[next]))next+=dir;
      const target=chase?cursor:requested?pulses[0][0]-28:(next===0?home:tracks[next].min+20);
      const reach=clamp(Math.abs(tracks[next].y-y)*.35+82,75,205);
      leap(next,x+clamp(target-x,-reach,reach));fly();wake();return;
    }
    const t=tracks[row];
    let goalX=row?t.min+8:home,limit=117;
    if(chase){
      const delta=cursor-x;
      goalX=Math.abs(delta)<15?x:cursor-Math.sign(delta)*13;
      limit=190;
      if(pointer.hop&&goal===row&&Math.abs(delta)<24&&now-land>.22){
        pointer.hop=false;leap(row,x+face*11,4);fly();wake();return;
      }
    }else if(show==='intro'&&row===0){
      const [a,b]=pulses[0];
      goalX=b-4;limit=requested?171:93;
      if(x>=a-27&&x<a||x>b&&x<b+30){leap(0,goalX);fly();wake();return}
      if(nearBite&&Math.abs(x-goalX)<1.4&&now-land>.24){
        dotDir=-1;face=1;show='bite';requested=false;meal=now;paintClock();
      }
    }else if(show==='bite'){
      const age=now-meal;
      if(age<.69){
        paint(age<.22?4:7,age<.24?9*Math.sin(age/.24*Math.PI):0);
        wake();return;
      }
      show='home';
    }
    goalX=safe(row,goalX);
    if(now-land>.115&&crossPulse(goalX)){fly();wake();return}
    const diff=goalX-x;
    const desired=Math.abs(diff)<.8?0:Math.sign(diff)*Math.min(limit,Math.sqrt(1300*Math.max(0,Math.abs(diff)-.4)));
    v=step(v,desired,(v*desired<=0?995:690)*dt);
    if(now-land<.095)v=0;
    if(Math.abs(v)>3)face=Math.sign(v);
    const advance=v*dt;
    if(Math.abs(advance)>=Math.abs(diff)&&advance*diff>=0){x=goalX;v=0}
    else x=clamp(x+advance,t.min,t.max);
    y=ground(row,x);
    const press=now-land<.12?.14*Math.sin(Math.PI*(now-land)/.12):0;
    if(Math.abs(v)>3){
      idleAt=null;stride=(stride+dt*clamp(Math.abs(v)/7.4,8,22))%7;
      paint(Math.floor(stride),0,press);
    }else{
      if(idleAt===null)idleAt=now;
      if(chase&&Math.abs(cursor-x)>6)face=Math.sign(cursor-x);
      const nap=!chase&&show==='home'&&goal===row&&now-idleAt>1.15&&Math.abs(diff)<2;
      if(!chase&&now-idleAt>.5)face=1;
      paint(nap?8:7,0,press);
      if(nap&&now-meal>2.4&&!puffs.length&&!heat){if(visible(tracks[0]))wake();else last=0;return}
    }
    wake();
  }
  function wake(){if(!raf&&!document.hidden)raf=requestAnimationFrame(tick)}
  function listen(e){
    if(reduced.matches||e.pointerType==='touch'&&e.type==='pointermove')return;
    if(e.type==='pointerdown'&&e.target.closest('a,button'))return;
    if(act||snacks.length)return;
    if(scene && e.type==='pointermove' && pointer && Math.hypot(pointer.x-e.clientX,pointer.y-e.clientY)<3)return;
    interrupt();mood.alert=1;
    // The tiny orange sample can call the runner back for another bite.
    if(e.type==='pointerdown'&&pulses.length&&
       onBit(e.clientX+scrollX-left,e.clientY+scrollY)){
      show='intro';requested=true;pointer=null;idleAt=null;meal=-100;wake();return;
    }
    if(requested&&e.type==='pointermove'&&Math.abs(e.clientY+scrollY-tracks[0].y)<24)return;
    requested=false;
    pointer={x:e.clientX,y:e.clientY,hop:e.type==='pointerdown'&&Math.abs(e.clientY+scrollY-y)<23&&Math.abs(e.clientX+scrollX-left-x)<24};
    until=performance.now()+(e.pointerType==='touch'?3500:4600);
    idleAt=null;wake();
  }
  addEventListener('pointermove',listen,{passive:true});

  document.documentElement.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')pointer=null});
  addEventListener('scroll',()=>{if(scene&&!visible(tracks[row]))interrupt();wake()},{passive:true});
  addEventListener('resize',measure);
  document.addEventListener('visibilitychange',()=>{last=0;wake()});
  reduced.addEventListener('change',()=>{resetExtra();show='home';wake()});
  if('ResizeObserver' in window){
    const ro=new ResizeObserver(measure);
    for(const el of [title,document.querySelector('.imgtable'),...document.querySelectorAll('section')])ro.observe(el);
  }
  measure();document.fonts.ready.then(measure);
})();
