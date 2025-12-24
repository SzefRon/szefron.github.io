var elt = document.getElementById('calculator');
var calculator = Desmos.GraphingCalculator(elt, { expressions: false, settingsMenu: false, zoomButtons: false });

var state = {
    "version": 11,
    "randomSeed": "49c8d74f87a633ed6d5be8204d904b35",
    "graph": {
        "viewport": {
            "xmin": -1.4987208975541004,
            "ymin": -5.519717564999901,
            "xmax": 1.499936329008401,
            "ymax": 5.521338709250253
        },
        "showGrid": false,
        "showXAxis": false,
        "showYAxis": false,
        "userLockedViewport": true,
        "__v12ViewportLatexStash": {
            "xmin": "-1.4987208975541004",
            "xmax": "1.499936329008401",
            "ymin": "-5.519717564999901",
            "ymax": "5.521338709250253"
        }
    },
    "expressions": {
        "list": [
            {
                "type": "expression",
                "id": "9",
                "color": "#388c46",
                "latex": "b_{oidNum}=50",
                "slider": {
                    "step": "1"
                }
            },
            {
                "type": "expression",
                "id": "16",
                "color": "#000000",
                "latex": "b_{oxSize}=2.8"
            },
            {
                "type": "expression",
                "id": "19",
                "color": "#388c46",
                "latex": "b_{oidShape1len}=0.177",
                "slider": {
                    "hardMin": true,
                    "hardMax": true,
                    "min": "0",
                    "max": "1"
                }
            },
            {
                "type": "expression",
                "id": "27",
                "color": "#6042a6",
                "latex": "b_{oidSpeed}=0.693",
                "slider": {
                    "hardMin": true,
                    "hardMax": true,
                    "min": "0",
                    "max": "1"
                }
            },
            {
                "type": "expression",
                "id": "78",
                "color": "#c74440",
                "latex": "s_{epmult}=2.58",
                "slider": {
                    "hardMin": true,
                    "hardMax": true,
                    "min": "0",
                    "max": "5"
                }
            },
            {
                "type": "expression",
                "id": "86",
                "color": "#6042a6",
                "latex": "c_{ohmult}=0.1"
            },
            {
                "type": "expression",
                "id": "79",
                "color": "#2d70b3",
                "latex": "a_{lignmult}=1.71",
                "slider": {
                    "hardMin": true,
                    "hardMax": true,
                    "min": "0",
                    "max": "5"
                }
            },
            {
                "type": "expression",
                "id": "25",
                "color": "#2d70b3",
                "latex": "s_{tart}=1",
                "slider": {
                    "hardMin": true,
                    "hardMax": true,
                    "min": "0",
                    "max": "1",
                    "step": "1"
                }
            },
            {
                "type": "expression",
                "id": "87",
                "color": "#c74440",
                "latex": "f_{lowPoint}=\\left(0,0\\right)",
                "hidden": true,
                "slider": {
                    "hardMax": true,
                    "max": "2\\pi"
                }
            },
            {
                "type": "expression",
                "id": "4",
                "color": "#388c46",
                "latex": "R_{eset}=P_{os}\\to R_{andPos}\\left(\\operatorname{random}\\left(b_{oidNum}\\right),\\operatorname{random}\\left(b_{oidNum}\\right)\\right),V_{el}\\to R_{andDir}\\left(\\operatorname{random}\\left(b_{oidNum}\\right)\\right)"
            },
            {
                "type": "folder",
                "id": "2",
                "title": "data",
                "collapsed": true
            },
            {
                "type": "expression",
                "id": "3",
                "folderId": "2",
                "color": "#2d70b3",
                "latex": "P_{os}=\\left[\\left(-0.3272966890832545,-0.04668970506652936\\right),\\left(-0.8055547654248402,-0.6003048410000053\\right),\\left(1.0882747853275037,-0.43327439113179256\\right),\\left(0.2751079340387017,0.8782590956658667\\right),\\left(0.5140487009279155,-1.028862311710439\\right),\\left(0.9943447831146885,-0.7439262274025227\\right),\\left(-0.838102864847197,-0.23096595775532158\\right),\\left(0.32828705606353137,1.0057116508249475\\right),\\left(-0.9029146238206862,-1.009261292721875\\right),\\left(-0.26418949044769113,0.7163863830386621\\right),\\left(0.45558357368207836,0.43765105928211345\\right),\\left(0.5614107825341734,0.2658126102751075\\right),\\left(-0.9078544119632187,0.795174626780395\\right),\\left(-1.0040350190790954,1.266064535340567\\right),\\left(0.062455540906300566,1.1944848752263426\\right),\\left(-1.0177535697393223,-0.916880546131914\\right),\\left(-0.4430528633893104,-0.4356367097187328\\right),\\left(-1.0580432292943396,-0.8356761164514055\\right),\\left(-1.1768130271459334,-1.2285102717014735\\right),\\left(0.23330525693848436,0.6297173363041177\\right),\\left(0.8340098054879008,-0.6576437569613569\\right),\\left(0.5206802425200472,1.3278184330192113\\right),\\left(0.8847139551759704,0.07687346225341551\\right),\\left(-0.35148573019899665,0.9238780792185497\\right),\\left(0.36761887164100715,-0.4429051062953352\\right),\\left(0.11111911969704824,-0.7915138472545918\\right),\\left(-0.4763650598385193,0.6684529360356914\\right),\\left(0.2955694750973241,0.040154341965906726\\right),\\left(0.050928708707675074,-1.04050086416384\\right),\\left(-1.3718366148923238,0.3305910492873836\\right),\\left(1.2777936796453409,-1.114292909562167\\right),\\left(-0.6461878209813681,-0.7985931499014869\\right),\\left(-1.2220066395681335,0.3129797488765875\\right),\\left(0.009347596801686953,0.0635614407280578\\right),\\left(0.26937413619630823,-0.27913603802108367\\right),\\left(1.2043002791818704,0.41937615003845563\\right),\\left(-0.41919194786285396,-0.0044337453557550255\\right),\\left(1.0863082519956295,1.3661280432396374\\right),\\left(-0.6585049100540442,0.5112247735484645\\right),\\left(-0.08465964170269435,0.0694565841799788\\right),\\left(0.5799451242360674,1.0902556442989693\\right),\\left(0.6387555586319218,-0.3937357648015454\\right),\\left(-0.21853965913612128,-0.36395057384897345\\right),\\left(0.0531565249237711,1.3459599544343366\\right),\\left(-1.2368275789109073,-0.4108532084740032\\right),\\left(-0.5298744003133361,-0.1305048735909573\\right),\\left(-0.3892453744122366,-1.2092551250328276\\right),\\left(0.621411504872428,0.8223089068473839\\right),\\left(0.2805476163785212,-1.2885152722740614\\right),\\left(-0.2260388848679109,-0.4866708585663443\\right)\\right]",
                "hidden": true
            },
            {
                "type": "expression",
                "id": "10",
                "folderId": "2",
                "color": "#6042a6",
                "latex": "V_{el}=\\left[\\left(-0.6122719264669331,-0.7906472589343938\\right),\\left(-0.24989724570592364,-0.9682723617808128\\right),\\left(0.9020408544885613,0.4316506652763855\\right),\\left(0.71586064986321,0.6982431739569122\\right),\\left(-0.46904407616551985,0.8831747588184538\\right),\\left(-0.6963316041777142,-0.7177202080360362\\right),\\left(0.5937722051148063,-0.8046331887469597\\right),\\left(-0.9603339382700533,-0.2788525183797511\\right),\\left(0.41402213316013703,-0.9102668143206858\\right),\\left(-0.9990616285029942,0.043311227793092544\\right),\\left(-0.6880289218278296,0.7256832661212702\\right),\\left(0.047151620575633414,0.9988877437815981\\right),\\left(-0.5148341182118711,0.8572898172292758\\right),\\left(-0.7838429424652403,-0.6209591303358329\\right),\\left(-0.4558747935423483,0.8900439161146608\\right),\\left(0.6067202087654583,-0.7949154598292819\\right),\\left(-0.9997244754702306,0.023472817167361135\\right),\\left(-0.12157443903233793,0.9925823168755186\\right),\\left(-0.7769893995710846,0.6295136797196431\\right),\\left(-0.9954209895078698,0.09558793672411454\\right),\\left(0.12412581383113483,-0.9922664875630732\\right),\\left(-0.9972279789082618,0.0744067072416414\\right),\\left(0.911230545967051,0.4118967007595354\\right),\\left(0.4274455149335946,0.904041111766027\\right),\\left(0.17462523770645091,-0.9846349711217683\\right),\\left(0.42902534795977104,0.9032924503215984\\right),\\left(0.5940103507995431,-0.8044573967234087\\right),\\left(0.9771494506423304,0.21255340766356084\\right),\\left(-0.547850942342072,-0.8365759648560934\\right),\\left(-0.9443490829189203,0.32894499477905753\\right),\\left(-0.5188859762919358,0.8548434614638897\\right),\\left(-0.9654286214018438,0.2606675602719587\\right),\\left(0.48946058211231636,0.8720254231146432\\right),\\left(0.9877392741955466,0.1561125434154951\\right),\\left(-0.9532290653442691,-0.30224881965508343\\right),\\left(-0.20112026877710712,0.9795665559251318\\right),\\left(0.28448829769940687,0.9586795129093422\\right),\\left(-0.5920559030400616,-0.8058968964299448\\right),\\left(-0.998961405540814,-0.045564352732384954\\right),\\left(0.9762537799537857,-0.21663000052150042\\right),\\left(-0.9999741401467843,-0.007191594934315375\\right),\\left(0.9856037068121699,-0.16907197614658168\\right),\\left(0.8786575360806905,-0.47745254663538034\\right),\\left(-0.3540819358341149,-0.9352144046773262\\right),\\left(0.6106926643578865,0.7918677097214318\\right),\\left(0.37506643092628345,0.9269979354843351\\right),\\left(0.00934234495704708,-0.9999563593430983\\right),\\left(0.12275413652483867,-0.9924371123482038\\right),\\left(-0.7072616913557142,0.7069518370728338\\right),\\left(0.2114192097009559,-0.9773954766466966\\right)\\right]",
                "hidden": true
            },
            {
                "type": "folder",
                "id": "23",
                "title": "logic"
            },
            {
                "type": "expression",
                "id": "37",
                "folderId": "23",
                "color": "#6042a6",
                "latex": "n_{othingVariable}=0"
            },
            {
                "type": "expression",
                "id": "36",
                "folderId": "23",
                "color": "#388c46",
                "latex": "D_{oNothing}\\left(x\\right)=n_{othingVariable}\\to0",
                "hidden": true
            },
            {
                "type": "expression",
                "id": "24",
                "folderId": "23",
                "color": "#c74440",
                "latex": "L_{oop}\\left(d_{t}\\right)=u_{pdateVel},P_{os}\\to i_{nBounds}\\left(P_{os}+V_{el}\\cdot d_{t}\\cdot0.001\\cdot b_{oidSpeed}\\right)"
            },
            {
                "type": "expression",
                "id": "31",
                "folderId": "23",
                "color": "#388c46",
                "latex": "i_{nBounds}\\left(p\\right)=\\left(\\operatorname{mod}\\left(p.x-0.5b_{oxSize},b_{oxSize}\\right)-0.5b_{oxSize},\\operatorname{mod}\\left(p.y-0.5b_{oxSize},b_{oxSize}\\right)-0.5b_{oxSize}\\right)"
            },
            {
                "type": "expression",
                "id": "33",
                "folderId": "23",
                "color": "#000000",
                "latex": "u_{pdateVel}=V_{el}\\to\\left[u_{pdateVel2}\\left(P_{os}\\left[i\\right],V_{el}\\left[i\\right]\\right)\\operatorname{for}i=\\left[1,...,b_{oidNum}\\right]\\right]"
            },
            {
                "type": "expression",
                "id": "47",
                "folderId": "23",
                "color": "#6042a6",
                "latex": "u_{pdateVel2}\\left(p,v\\right)=n_{orm}\\left(v+s_{epmult}\\cdot s_{eparation}\\left(p\\right)+a_{lignmult}\\cdot a_{lignment}\\left(p\\right)+c_{ohmult}\\cdot c_{ohesion}\\left(p\\right)+0.05f_{lowPoint}\\right)"
            },
            {
                "type": "expression",
                "id": "38",
                "folderId": "23",
                "color": "#000000",
                "latex": "s_{eparation}\\left(p\\right)=\\sum_{i=1}^{b_{oidNum}}d_{istMult}\\left(d_{ist}\\left(P_{os}\\left[i\\right],p\\right),10\\right)\\cdot\\left(p-P_{os}\\left[i\\right]\\right)"
            },
            {
                "type": "expression",
                "id": "54",
                "folderId": "23",
                "color": "#000000",
                "latex": "a_{lignment}\\left(p\\right)=\\frac{\\left(\\sum_{i=1}^{b_{oidNum}}d_{istMult}\\left(d_{ist}\\left(P_{os}\\left[i\\right],p\\right),5\\right)\\cdot\\left(V_{el}\\left[i\\right]\\right)\\right)}{b_{oidNum}}"
            },
            {
                "type": "expression",
                "id": "56",
                "folderId": "23",
                "color": "#2d70b3",
                "latex": "c_{ohesion}\\left(p\\right)=\\left(c_{enter}-p\\right)"
            },
            {
                "type": "expression",
                "id": "55",
                "folderId": "23",
                "color": "#c74440",
                "latex": "c_{enter}=\\frac{\\operatorname{total}\\left(P_{os}\\right)}{b_{oidNum}}",
                "hidden": true
            },
            {
                "type": "expression",
                "id": "51",
                "folderId": "23",
                "color": "#2d70b3",
                "latex": "d_{istMult}\\left(d,p\\right)=\\frac{1}{\\left(d+1\\right)^{p}}",
                "hidden": true
            },
            {
                "type": "folder",
                "id": "50",
                "title": "helper",
                "collapsed": true
            },
            {
                "type": "expression",
                "id": "12",
                "folderId": "50",
                "color": "#c74440",
                "latex": "R_{andDir}\\left(\\alpha\\right)=\\left(\\cos\\left(2\\pi\\alpha\\right),\\sin\\left(2\\pi\\alpha\\right)\\right)"
            },
            {
                "type": "expression",
                "id": "17",
                "folderId": "50",
                "color": "#c74440",
                "latex": "R_{andPos}\\left(x,y\\right)=\\left(b_{oxSize}x-0.5b_{oxSize},b_{oxSize}y-0.5b_{oxSize}\\right)"
            },
            {
                "type": "expression",
                "id": "48",
                "folderId": "50",
                "color": "#000000",
                "latex": "n_{orm}\\left(p\\right)=\\frac{p}{l_{en}\\left(p\\right)}"
            },
            {
                "type": "expression",
                "id": "44",
                "folderId": "50",
                "color": "#c74440",
                "latex": "d_{ist}\\left(p_{1},p_{2}\\right)=l_{en}\\left(p_{1}-p_{2}\\right)"
            },
            {
                "type": "expression",
                "id": "53",
                "folderId": "50",
                "color": "#6042a6",
                "latex": "l_{en}\\left(p\\right)=e_{len}\\left(p\\right)"
            },
            {
                "type": "expression",
                "id": "41",
                "folderId": "50",
                "color": "#388c46",
                "latex": "e_{len}\\left(p\\right)=\\sqrt{p.x^{2}+p.y^{2}}"
            },
            {
                "type": "expression",
                "id": "43",
                "folderId": "50",
                "color": "#000000",
                "latex": "m_{len}\\left(p\\right)=\\left|p.x\\right|+\\left|p.y\\right|"
            },
            {
                "type": "folder",
                "id": "21",
                "title": "draw",
                "collapsed": true
            },
            {
                "type": "expression",
                "id": "5",
                "folderId": "21",
                "color": "#fa7e19",
                "latex": "b_{oidShape1}\\left(P_{os}\\left[i\\right],V_{el}\\left[i\\right]\\right)\\operatorname{for}i=\\left[1,...,b_{oidNum}\\right]",
                "lineWidth": "20"
            },
            {
                "type": "expression",
                "id": "18",
                "folderId": "21",
                "color": "#2d70b3",
                "latex": "b_{oidShape1}\\left(p,v\\right)=\\operatorname{polygon}\\left(p,\\left(p.x+b_{oidShape1len}v.x,p.y+b_{oidShape1len}v.y\\right)\\right)"
            },
            {
                "type": "expression",
                "id": "28",
                "folderId": "21",
                "color": "#000000",
                "latex": "P_{os}",
                "lines": false,
                "pointStyle": "OPEN",
                "pointSize": "30",
                "movablePointSize": "30"
            },
            {
                "type": "expression",
                "id": "34",
                "folderId": "21",
                "color": "#c74440",
                "latex": "h_{bs}=b_{oxSize}\\cdot0.5"
            },
            {
                "type": "expression",
                "id": "58",
                "folderId": "21",
                "color": "#2d70b3",
                "latex": "c_{ol}=\\operatorname{rgb}\\left(200,200,200\\right)"
            },
            {
                "type": "expression",
                "id": "57",
                "folderId": "21",
                "color": "#000000",
                "latex": "y\\ge-10\\left\\{x\\ge h_{bs}\\right\\}",
                "colorLatex": "c_{ol}",
                "fillOpacity": "1"
            },
            {
                "type": "expression",
                "id": "59",
                "folderId": "21",
                "color": "#388c46",
                "latex": "y\\ge-10\\left\\{x\\le-h_{bs}\\right\\}",
                "colorLatex": "c_{ol}",
                "fillOpacity": "1"
            },
            {
                "type": "expression",
                "id": "60",
                "folderId": "21",
                "color": "#6042a6",
                "latex": "y\\ge-10\\left\\{y\\ge h_{bs}\\right\\}",
                "colorLatex": "c_{ol}",
                "fillOpacity": "1"
            },
            {
                "type": "expression",
                "id": "61",
                "folderId": "21",
                "color": "#000000",
                "latex": "y\\ge-10\\left\\{y\\le-h_{bs}\\right\\}",
                "colorLatex": "c_{ol}",
                "fillOpacity": "1"
            },
            {
                "type": "expression",
                "id": "35",
                "folderId": "21",
                "color": "#000000",
                "latex": "\\operatorname{polygon}\\left(\\left(-h_{bs},-h_{bs}\\right),\\left(h_{bs},-h_{bs}\\right),\\left(h_{bs},h_{bs}\\right),\\left(-h_{bs},h_{bs}\\right)\\right)",
                "fill": false,
                "lineWidth": "20"
            }
        ],
        "ticker": {
            "handlerLatex": "\\left\\{s_{tart}=1:L_{oop}\\left(\\operatorname{dt}\\right),D_{oNothing}\\left(\\operatorname{dt}\\right)\\right\\}",
            "minStepLatex": "0",
            "open": true,
            "playing": true
        }
    },
    "includeFunctionParametersInRandomSeed": true,
    "doNotMigrateMovablePointStyle": true
};

calculator.setState(state);

const handPose = ml5.handPose();

// Webcam to canvas streaming
const error_label = document.getElementById('error_label');
const webcanvas = document.getElementById('webcanvas');
const ctx = webcanvas.getContext('2d');
const video = document.createElement('video');
video.autoplay = true;
video.playsInline = true;

// Set canvas size
function setCanvasSize() {
    webcanvas.width = video.videoWidth || 640;
    webcanvas.height = video.videoHeight || 480;
}

function drawVideoToCanvas() {
    if (video.readyState === video.HAVE_ENOUGH_DATA) {
        setCanvasSize();
        ctx.save();
        ctx.scale(-1, 1);
        ctx.drawImage(video, -webcanvas.width, 0, webcanvas.width, webcanvas.height);
        ctx.restore();
    }
    requestAnimationFrame(drawVideoToCanvas);
}

handPose.ready.then(() => {
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            video.srcObject = stream;
            video.onloadedmetadata = () => {
                setCanvasSize();
                drawVideoToCanvas();

                error_label.textContent = 'camera loaded';

                handPose.detectStart(ctx, handPoseCallback); 
            };
        })
        .catch(err => {
            console.error('Webcam error:', err);
            error_label.textContent = `Webcam error: ${err}`;
        });
});

var dir = [0.0, 0.0];
var coherence_multiplier = 0.1;
var boid_speed_fin = 0.693;
var boid_speed = 0.693;

function handPoseCallback(results, error) {
    if (fingerSpreadCheck(results)) {}
    else if (indexDirCheck(results)) {}
}

function dist3D(p1, p2) {
    const dx = p1.x3D - p2.x3D;
    const dy = p1.y3D - p2.y3D;
    const dz = p1.z3D - p2.z3D;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function dist2D(p1, p2) {
    const dx = p1.x3D - p2.x3D;
    const dy = p1.y3D - p2.y3D;
    return Math.sqrt(dx * dx + dy * dy);
}

function fingerSpreadCheck(results) {
    if (results && results.length > 0) {
        var h = results[0];
        var tt = h.thumb_tip;
        var it = h.index_finger_tip;
        var mt = h.middle_finger_tip;
        var rt = h.ring_finger_tip;
        var pt = h.pinky_finger_tip;
        var wr = h.wrist;

        var dist = dist3D(tt, wr) + dist3D(it, wr)
            + dist3D(mt, wr) + dist3D(rt, wr) + dist3D(pt, wr);

        if (dist >= 0.72) {
            dir = [0.0, 0.0];
            boid_speed_fin = 0.693;
            coherence_multiplier = -0.05;
            return true;
        }
        else {
            if (dist < 0.42) {
                boid_speed_fin = 0;
                return true;
            }
            else {
                boid_speed_fin = 0.693;
                coherence_multiplier = 0.1;
                return false;
            }
        }
    }
    else {
        boid_speed_fin = 0.693;
        coherence_multiplier = 0.1;
    }
}

function indexDirCheck(results) {
    if (results && results.length > 0) {
        var h = results[0];
        var it = h.index_finger_tip;
        var ik = h.index_finger_mcp;

        if (dist2D(it, ik) < 0.06) {
            dir = [0.0, 0.0];
            return false;
        }

        var tdir = [
            ik.x3D - it.x3D,
            ik.y3D - it.y3D
        ];

        // Normalize dir vector
        var mag = Math.sqrt(tdir[0]*tdir[0] + tdir[1]*tdir[1]);
        var dirNorm = mag > 0 ? [tdir[0]/mag, tdir[1]/mag] : [0, 0];

        dir = dirNorm;
        return true;
    } 
    else {
        dir = [0.0, 0.0];
        return false;
    }
}

setInterval(() => {
    boid_speed += (boid_speed_fin - boid_speed) * 0.2;
    calculator.setExpression({id:"87",latex:`f_{lowPoint}=\\left(${-dir[0]},${dir[1]}\\right)`});
    calculator.setExpression({id:"86",latex:`c_{ohmult}=${coherence_multiplier}`})
    calculator.setExpression({id:"27",latex:`b_{oidSpeed}=${boid_speed}`});
}, 100)